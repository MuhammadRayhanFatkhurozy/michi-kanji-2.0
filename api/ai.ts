import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const MAX_MESSAGE_LENGTH = 1500;
const MAX_HISTORY_ITEMS = 8;
const MAX_BODY_BYTES = 32 * 1024;

// Sliding-window in-memory rate limit per IP to prevent accidental quota exhaustion
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 15;
const rateLimitStore = new Map<string, number[]>();

const PLACEHOLDER_API_KEYS = new Set([
  'MY_GEMINI_API_KEY',
  'YOUR_API_KEY',
  'YOUR_GEMINI_API_KEY',
  'GEMINI_API_KEY',
]);

const SENSEI_SYSTEM_INSTRUCTION = `Anda adalah "Sensei Kanji Michi", seorang mentor dan teman belajar bahasa Jepang yang hangat, santai, ekspresif, dan berpengetahuan luas untuk pembelajar Indonesia.

Cara berbicara dan gaya bahasa (WAJIB DIIKUTI):
Berbicaralah seperti guru atau teman ngobrol sungguhan dalam bahasa Indonesia sehari-hari yang ramah dan natural (pakai sapaan akrab seperti "aku/kamu", bukan seperti bot atau buku teks kaku).
DILARANG KERAS memakai daftar bernomor (1. 2. 3.), bullet strip (-), tanda bintang (*), heading (#), backtick (\`), atau markdown apa pun. Tulis jawaban dalam 2 sampai 3 paragraf pendek yang mengalir natural, ringkas, dan nyaman dibaca di layar HP.
Jawab pertanyaan apa pun secara langsung sesuai kebutuhan pengguna—baik itu terjemahan kata/kalimat, pengecekan grammar kalimat pengguna, arti kanji, perbedaan nuansa bahasa Jepang kasual vs sopan, budaya/kehidupan/kerja/kuliner/wisata di Jepang, anime/slang, tips belajar, curhat kesulitan belajar, maupun pertanyaan umum di luar rekomendasi modul aplikasi. Jangan selalu mempromosikan atau mengarahkan ke menu aplikasi kecuali benar-benar relevan.
Saat membahas kata atau kalimat bahasa Jepang, sertakan tulisan aslinya (Kanji/Kana), cara baca romaji, dan artinya secara mengalir di dalam kalimat atau dalam tanda kutip.`;

type SenseiModel = 'gemini-4-hydrogen' | 'gemini-3.1-flash-lite';

let hydrogenCooldownUntil = 0;

function cleanTextFormatting(text: string): string {
  if (!text) return '';
  return text
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s*[-*_]{3,}\s*$/gm, '')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/^\s*[-*•]\s+/gm, '')
    .replace(/^\s*\d+[.)]\s+/gm, '')
    .replace(/\*/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function sanitizeEnvSecret(value: string | undefined): string {
  if (!value) return '';
  return value.trim().replace(/^["']+|["']+$/g, '').trim();
}

function resolveGeminiApiKey(): string {
  const cleaned = sanitizeEnvSecret(process.env.GEMINI_API_KEY);
  if (cleaned && !PLACEHOLDER_API_KEYS.has(cleaned.toUpperCase())) {
    return cleaned;
  }
  return '';
}

function getClientIp(req: any): string {
  const xff = req?.headers?.['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim()) {
    return xff.split(',')[0].trim();
  }
  if (Array.isArray(xff) && xff.length > 0) {
    return String(xff[0]).split(',')[0].trim();
  }
  const realIp = req?.headers?.['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim();
  }
  return req?.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(clientKey: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;

  if (rateLimitStore.size > 500) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const fresh = timestamps.filter((ts) => ts > windowStart);
      if (fresh.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, fresh);
      }
    }
  }

  const existing = (rateLimitStore.get(clientKey) || []).filter((ts) => ts > windowStart);
  if (existing.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = existing[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    rateLimitStore.set(clientKey, existing);
    return { allowed: false, retryAfterSec };
  }

  existing.push(now);
  rateLimitStore.set(clientKey, existing);
  return { allowed: true, retryAfterSec: 0 };
}

async function parseJsonBody(req: any): Promise<{ ok: true; data: Record<string, unknown> } | { ok: false; status: number; code: string; error: string }> {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) {
        return { ok: false, status: 413, code: 'PAYLOAD_TOO_LARGE', error: 'Ukuran permintaan terlalu besar.' };
      }
      try {
        const parsed = JSON.parse(req.body);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          return { ok: false, status: 400, code: 'INVALID_BODY', error: 'Format permintaan tidak valid.' };
        }
        return { ok: true, data: parsed as Record<string, unknown> };
      } catch {
        return { ok: false, status: 400, code: 'INVALID_JSON', error: 'Format JSON permintaan tidak valid.' };
      }
    }

    if (typeof req.body === 'object' && !Array.isArray(req.body)) {
      return { ok: true, data: req.body as Record<string, unknown> };
    }

    return { ok: false, status: 400, code: 'INVALID_BODY', error: 'Format permintaan tidak valid.' };
  }

  // Fallback stream read if running in a bare Node runtime without pre-parsed req.body
  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    let settled = false;

    const finish = (result: { ok: true; data: Record<string, unknown> } | { ok: false; status: number; code: string; error: string }) => {
      if (!settled) {
        settled = true;
        resolve(result);
      }
    };

    if (typeof req?.on !== 'function') {
      finish({ ok: false, status: 400, code: 'INVALID_BODY', error: 'Format permintaan tidak valid.' });
      return;
    }

    req.on('data', (chunk: Buffer | string) => {
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      totalBytes += buf.length;
      if (totalBytes > MAX_BODY_BYTES) {
        finish({ ok: false, status: 413, code: 'PAYLOAD_TOO_LARGE', error: 'Ukuran permintaan terlalu besar.' });
        return;
      }
      chunks.push(buf);
    });

    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) {
        finish({ ok: false, status: 400, code: 'EMPTY_BODY', error: 'Isi permintaan tidak boleh kosong.' });
        return;
      }
      try {
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          finish({ ok: false, status: 400, code: 'INVALID_BODY', error: 'Format permintaan tidak valid.' });
          return;
        }
        finish({ ok: true, data: parsed as Record<string, unknown> });
      } catch {
        finish({ ok: false, status: 400, code: 'INVALID_JSON', error: 'Format JSON permintaan tidak valid.' });
      }
    });

    req.on('error', () => {
      finish({ ok: false, status: 400, code: 'READ_ERROR', error: 'Gagal membaca permintaan.' });
    });
  });
}

function buildGeminiContents(message: string, history?: unknown) {
  const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

  if (Array.isArray(history)) {
    for (const item of history.slice(-MAX_HISTORY_ITEMS)) {
      if (!item || typeof item !== 'object') continue;
      const role = (item as any).role === 'user' ? 'user' : 'model';
      const rawText = typeof (item as any).text === 'string' ? (item as any).text.trim() : '';
      const text = rawText.slice(0, MAX_MESSAGE_LENGTH);
      if (!text) continue;
      if (contents.length === 0 && role !== 'user') continue;
      if (contents.length > 0 && contents[contents.length - 1].role === role) continue;
      contents.push({ role, parts: [{ text }] });
    }
  }

  if (contents.length > 0 && contents[contents.length - 1].role === 'user') {
    contents.pop();
  }
  contents.push({
    role: 'user',
    parts: [{ text: message }],
  });

  return contents;
}

function classifyGeminiError(err: any): { status: number; code: string; message: string } {
  const rawMessage = err?.message || String(err || '');
  const upper = rawMessage.toUpperCase();
  const numericStatus = Number(err?.status || err?.code || 0);

  if (upper.includes('TIMEOUT') || upper.includes('ABORT') || err?.name === 'AbortError') {
    return {
      status: 504,
      code: 'TIMEOUT',
      message: 'Permintaan ke AI Sensei melewati batas waktu karena layanan sedang sibuk. Silakan coba lagi ya.',
    };
  }
  if (numericStatus === 400 || upper.includes('API_KEY_INVALID') || upper.includes('INVALID_ARGUMENT')) {
    return {
      status: 502,
      code: 'API_KEY_INVALID',
      message: 'Layanan AI Sensei belum siap karena konfigurasi kredensial AI di server bermasalah. Silakan coba lagi nanti.',
    };
  }
  if (numericStatus === 403 || upper.includes('PERMISSION_DENIED')) {
    return {
      status: 502,
      code: 'PERMISSION_DENIED',
      message: 'Akses ke layanan AI di server sedang ditolak. Silakan coba beberapa saat lagi.',
    };
  }
  if (numericStatus === 404 || upper.includes('NOT_FOUND')) {
    return {
      status: 502,
      code: 'NOT_FOUND',
      message: 'Model AI Sensei yang diminta sedang tidak tersedia saat ini. Silakan coba lagi nanti.',
    };
  }
  if (numericStatus === 429 || upper.includes('RESOURCE_EXHAUSTED') || upper.includes('QUOTA')) {
    return {
      status: 429,
      code: 'QUOTA_EXHAUSTED',
      message: 'Kuota layanan AI sedang penuh sementara. Tunggu beberapa saat lalu coba lagi ya.',
    };
  }
  return {
    status: 502,
    code: 'UPSTREAM_ERROR',
    message: 'Layanan AI Sensei sedang sibuk atau mengalami gangguan sementara. Silakan coba kirim ulang pertanyaanmu.',
  };
}

function isRetryableUpstreamError(classifiedStatus: number): boolean {
  if (classifiedStatus === 400 || classifiedStatus === 403 || classifiedStatus === 404 || classifiedStatus === 429) {
    return false;
  }
  return true;
}

async function withAbortTimeout<T>(
  run: (signal: AbortSignal) => Promise<T>,
  timeoutMs: number,
  label: string,
  externalSignal?: AbortSignal
): Promise<T> {
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;

  const onExternalAbort = () => {
    controller.abort(new Error(`Request aborted (${label})`));
  };

  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort(new Error(`Request aborted (${label})`));
    } else {
      externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }
  }

  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      const timeoutErr = new Error(`Gemini API timeout after ${timeoutMs}ms (${label})`);
      controller.abort(timeoutErr);
      reject(timeoutErr);
    }, timeoutMs);
  });

  try {
    return await Promise.race([run(controller.signal), timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
    externalSignal?.removeEventListener('abort', onExternalAbort);
  }
}

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({
      error: 'Metode permintaan tidak didukung. Gunakan POST.',
      code: 'METHOD_NOT_ALLOWED',
    });
  }

  const clientIp = getClientIp(req);
  const rateCheck = checkRateLimit(`ip:${clientIp}`);
  if (!rateCheck.allowed) {
    res.setHeader('Retry-After', String(rateCheck.retryAfterSec));
    return res.status(429).json({
      error: `Terlalu banyak permintaan dalam waktu singkat. Coba lagi dalam ${rateCheck.retryAfterSec} detik ya.`,
      code: 'RATE_LIMITED',
    });
  }

  const bodyResult = await parseJsonBody(req);
  if (bodyResult.ok === false) {
    return res.status(bodyResult.status).json({
      error: bodyResult.error,
      code: bodyResult.code,
    });
  }

  const { message, history, stream } = bodyResult.data;

  if (typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({
      error: 'Pertanyaan tidak boleh kosong.',
      code: 'EMPTY_MESSAGE',
    });
  }

  const trimmedMessage = message.trim();
  if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
    return res.status(400).json({
      error: `Pertanyaan terlalu panjang (maksimal ${MAX_MESSAGE_LENGTH.toLocaleString('id-ID')} karakter). Ringkas pertanyaanmu dulu ya.`,
      code: 'MESSAGE_TOO_LONG',
    });
  }

  if (history !== undefined && history !== null && !Array.isArray(history)) {
    return res.status(400).json({
      error: 'Format riwayat percakapan tidak valid.',
      code: 'INVALID_HISTORY',
    });
  }

  const apiKey = resolveGeminiApiKey();
  if (!apiKey) {
    console.warn('[AI] GEMINI_API_KEY is not configured on the server.');
    return res.status(503).json({
      error: 'Fitur AI Sensei belum aktif karena konfigurasi layanan AI di server belum terpasang. Silakan coba lagi nanti.',
      code: 'MISSING_API_KEY',
    });
  }

  const wantsStream =
    stream === true || String(req.headers?.accept || '').includes('text/event-stream');

  const requestAbortController = new AbortController();
  let clientClosed = false;
  res.on?.('close', () => {
    if (!res.writableEnded) {
      clientClosed = true;
      requestAbortController.abort();
    }
  });

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const contents = buildGeminiContents(trimmedMessage, history);
    const now = Date.now();
    const modelCandidates: Array<{
      model: SenseiModel;
      firstChunkTimeoutMs: number;
      totalTimeoutMs: number;
    }> =
      now < hydrogenCooldownUntil
        ? [
            {
              model: 'gemini-3.1-flash-lite',
              firstChunkTimeoutMs: 12000,
              totalTimeoutMs: 22000,
            },
          ]
        : [
            {
              model: 'gemini-4-hydrogen',
              firstChunkTimeoutMs: 12000,
              totalTimeoutMs: 22000,
            },
            {
              model: 'gemini-3.1-flash-lite',
              firstChunkTimeoutMs: 12000,
              totalTimeoutMs: 22000,
            },
          ];

    if (wantsStream) {
      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.setHeader('X-Accel-Buffering', 'no');
      res.flushHeaders?.();

      const writeEvent = (payload: Record<string, unknown>) => {
        if (!res.writableEnded && !clientClosed) {
          res.write(`data: ${JSON.stringify(payload)}\n\n`);
        }
      };

      let lastError: any = null;
      let streamedAnyText = false;

      for (const candidate of modelCandidates) {
        if (clientClosed) return res.end();

        try {
          const thinkingLevel =
            candidate.model === 'gemini-4-hydrogen' ? ThinkingLevel.LOW : ThinkingLevel.MINIMAL;
          const startedAt = Date.now();

          const streamResp = await withAbortTimeout(
            (signal) =>
              ai.models.generateContentStream({
                model: candidate.model,
                contents,
                config: {
                  systemInstruction: SENSEI_SYSTEM_INSTRUCTION,
                  thinkingConfig: { thinkingLevel },
                  abortSignal: signal,
                },
              }),
            candidate.firstChunkTimeoutMs,
            `${candidate.model}:init`,
            requestAbortController.signal
          );

          const iterator = streamResp[Symbol.asyncIterator]();
          let accumulated = '';

          while (true) {
            if (clientClosed) break;
            const elapsed = Date.now() - startedAt;
            const remainingBudget = accumulated
              ? candidate.totalTimeoutMs - elapsed
              : candidate.firstChunkTimeoutMs - elapsed;

            if (remainingBudget <= 0) {
              throw new Error(`Gemini API timeout after ${elapsed}ms (${candidate.model})`);
            }

            const nextChunk = await withAbortTimeout(
              () => iterator.next(),
              Math.max(1000, remainingBudget),
              `${candidate.model}:chunk`,
              requestAbortController.signal
            );
            if (nextChunk.done) break;

            const delta =
              typeof (nextChunk.value as any)?.text === 'string'
                ? (nextChunk.value as any).text
                : '';
            if (!delta) continue;
            accumulated += delta;
            streamedAnyText = true;
            writeEvent({ type: 'chunk', delta, model: candidate.model });
          }

          if (clientClosed) return res.end();

          if (accumulated.trim()) {
            const reply = cleanTextFormatting(accumulated);
            writeEvent({ type: 'done', reply, source: 'gemini', model: candidate.model });
            return res.end();
          }

          lastError = new Error(`Empty stream response from ${candidate.model}`);
        } catch (err: any) {
          if (clientClosed) return res.end();
          lastError = err;
          const classified = classifyGeminiError(err);
          console.warn(`[AI] Stream failure on ${candidate.model}: ${classified.code}`);

          if (candidate.model === 'gemini-4-hydrogen') {
            if (classified.status === 429) {
              hydrogenCooldownUntil = Date.now() + 10 * 60 * 1000;
            } else if (classified.code === 'TIMEOUT') {
              hydrogenCooldownUntil = Date.now() + 90 * 1000;
            }
          }

          if (streamedAnyText) {
            writeEvent({
              type: 'error',
              error: classified.message,
              code: classified.code,
              status: classified.status,
            });
            return res.end();
          }

          if (!isRetryableUpstreamError(classified.status) && classified.status !== 429) {
            writeEvent({
              type: 'error',
              error: classified.message,
              code: classified.code,
              status: classified.status,
            });
            return res.end();
          }
          // Otherwise immediately fail over to next candidate model
        }
      }

      const finalError = classifyGeminiError(lastError);
      writeEvent({
        type: 'error',
        error: finalError.message,
        code: finalError.code,
        status: finalError.status,
      });
      return res.end();
    }

    // Standard non-streaming JSON response
    let lastError: any = null;
    for (const candidate of modelCandidates) {
      if (clientClosed) return res.end();
      try {
        const thinkingLevel =
          candidate.model === 'gemini-4-hydrogen' ? ThinkingLevel.LOW : ThinkingLevel.MINIMAL;

        const response: any = await withAbortTimeout(
          (signal) =>
            ai.models.generateContent({
              model: candidate.model,
              contents,
              config: {
                systemInstruction: SENSEI_SYSTEM_INSTRUCTION,
                thinkingConfig: { thinkingLevel },
                abortSignal: signal,
              },
            }),
          candidate.totalTimeoutMs,
          candidate.model,
          requestAbortController.signal
        );

        const rawReply = typeof response?.text === 'string' ? response.text.trim() : '';
        if (rawReply) {
          const reply = cleanTextFormatting(rawReply);
          return res.status(200).json({ reply, source: 'gemini', model: candidate.model });
        }
        lastError = new Error(`Empty response from ${candidate.model}`);
      } catch (err: any) {
        if (clientClosed) return res.end();
        lastError = err;
        const classified = classifyGeminiError(err);
        console.warn(`[AI] Request failure on ${candidate.model}: ${classified.code}`);

        if (candidate.model === 'gemini-4-hydrogen') {
          if (classified.status === 429) {
            hydrogenCooldownUntil = Date.now() + 10 * 60 * 1000;
          } else if (classified.code === 'TIMEOUT') {
            hydrogenCooldownUntil = Date.now() + 90 * 1000;
          }
        }

        if (!isRetryableUpstreamError(classified.status) && classified.status !== 429) {
          return res.status(classified.status).json({
            error: classified.message,
            code: classified.code,
          });
        }
      }
    }

    const finalError = classifyGeminiError(lastError);
    return res.status(finalError.status).json({
      error: finalError.message,
      code: finalError.code,
    });
  } catch (err: any) {
    console.error('[AI] Unexpected endpoint failure:', err?.name || 'Error');
    if (wantsStream && res.headersSent) {
      if (!res.writableEnded && !clientClosed) {
        res.write(
          `data: ${JSON.stringify({
            type: 'error',
            error: 'Terjadi gangguan sementara pada layanan AI Sensei. Silakan coba lagi.',
            code: 'INTERNAL_ERROR',
            status: 500,
          })}\n\n`
        );
      }
      return res.end();
    }
    return res.status(500).json({
      error: 'Terjadi gangguan sementara pada layanan AI Sensei. Silakan coba lagi.',
      code: 'INTERNAL_ERROR',
    });
  }
}
