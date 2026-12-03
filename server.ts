import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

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

dotenv.config({ path: '.env.local' });
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProduction = process.env.NODE_ENV === 'production';

function resolveServerPort(): number {
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--port' && args[i + 1]) {
      const parsed = Number(args[i + 1]);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    } else if (args[i].startsWith('--port=')) {
      const parsed = Number(args[i].split('=')[1]);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    }
  }

  const envPort = Number(process.env.PORT);
  // In development, nginx reverse proxy listens on 8080 and forwards to 3000.
  if (!isProduction && envPort === 8080) {
    return 3000;
  }
  return Number.isFinite(envPort) && envPort > 0 ? envPort : 3000;
}

const app = express();
const PORT = resolveServerPort();

app.use(express.json());

function resolveGeminiApiKey(): string {
  const candidates = [
    process.env.GEMINI_API_KEY,
    process.env.GOOGLE_API_KEY,
    process.env.API_KEY,
    process.env.GOOGLE_GENERATIVE_AI_API_KEY,
  ];
  for (const candidate of candidates) {
    const trimmed = (candidate || '').trim();
    if (trimmed && trimmed !== 'MY_GEMINI_API_KEY') {
      return trimmed;
    }
  }
  return '';
}

// Initialize GoogleGenAI client with required aistudio-build user agent header
function getGeminiClient(): GoogleGenAI | null {
  const key = resolveGeminiApiKey();
  if (!key) return null;
  return new GoogleGenAI({
    apiKey: key,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function buildGeminiContents(message: string, history?: unknown) {
  const contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

  if (Array.isArray(history)) {
    for (const item of history.slice(-8)) {
      if (!item || typeof item !== 'object') continue;
      const role = (item as any).role === 'user' ? 'user' : 'model';
      const text = typeof (item as any).text === 'string' ? (item as any).text.trim() : '';
      if (!text) continue;
      // Gemini multi-turn contents must start with a 'user' turn
      if (contents.length === 0 && role !== 'user') continue;
      // Enforce strict role alternation
      if (contents.length > 0 && contents[contents.length - 1].role === role) continue;
      contents.push({ role, parts: [{ text }] });
    }
  }

  // Ensure the final turn is from 'user' without consecutive 'user' entries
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

  if (numericStatus === 400 || upper.includes('API_KEY_INVALID') || upper.includes('INVALID_ARGUMENT')) {
    return {
      status: 400,
      code: 'API_KEY_INVALID',
      message: 'Kunci API Gemini tidak valid atau permintaan bermasalah. Silakan periksa kunci API di panel Settings > Secrets.',
    };
  }
  if (numericStatus === 403 || upper.includes('PERMISSION_DENIED')) {
    return {
      status: 403,
      code: 'PERMISSION_DENIED',
      message: 'Akses Gemini API ditolak. Pastikan kunci API yang aktif sudah benar di panel Settings > Secrets.',
    };
  }
  if (numericStatus === 404 || upper.includes('NOT_FOUND')) {
    return {
      status: 404,
      code: 'NOT_FOUND',
      message: 'Model AI Gemini yang diminta tidak tersedia saat ini. Silakan coba lagi nanti.',
    };
  }
  if (numericStatus === 429 || upper.includes('RESOURCE_EXHAUSTED') || upper.includes('QUOTA')) {
    return {
      status: 429,
      code: 'RESOURCE_EXHAUSTED',
      message: 'Kuota harian Gemini API (Free Tier) sedang habis sementara. Tunggu beberapa saat hingga kuota reset, atau pilih kunci API dengan penagihan aktif di panel Settings > Secrets.',
    };
  }
  return {
    status: 502,
    code: 'UPSTREAM_ERROR',
    message: 'Layanan AI Gemini sedang sibuk atau mengalami gangguan sementara. Silakan coba kirim ulang pertanyaanmu.',
  };
}

const SENSEI_SYSTEM_INSTRUCTION = `Anda adalah "Sensei Kanji Michi", seorang mentor dan teman belajar bahasa Jepang yang hangat, santai, ekspresif, dan berpengetahuan luas untuk pembelajar Indonesia.

Cara berbicara dan gaya bahasa (WAJIB DIIKUTI):
Berbicaralah seperti guru atau teman ngobrol sungguhan dalam bahasa Indonesia sehari-hari yang ramah dan natural (pakai sapaan akrab seperti "aku/kamu", bukan seperti bot atau buku teks kaku).
DILARANG KERAS memakai daftar bernomor (1. 2. 3.), bullet strip (-), tanda bintang (*), heading (#), backtick (\`), atau markdown apa pun. Tulis jawaban dalam 2 sampai 3 paragraf pendek yang mengalir natural, ringkas, dan nyaman dibaca di layar HP.
Jawab pertanyaan apa pun secara langsung sesuai kebutuhan pengguna—baik itu terjemahan kata/kalimat, pengecekan grammar kalimat pengguna, arti kanji, perbedaan nuansa bahasa Jepang kasual vs sopan, budaya/kehidupan/kerja/kuliner/wisata di Jepang, anime/slang, tips belajar, curhat kesulitan belajar, maupun pertanyaan umum di luar rekomendasi modul aplikasi. Jangan selalu mempromosikan atau mengarahkan ke menu aplikasi kecuali benar-benar relevan.
Saat membahas kata atau kalimat bahasa Jepang, sertakan tulisan aslinya (Kanji/Kana), cara baca romaji, dan artinya secara mengalir di dalam kalimat atau dalam tanda kutip.`;

type SenseiModel = 'gemini-4-hydrogen' | 'gemini-3.1-flash-lite';
let hydrogenQuotaCooldownUntil = 0;

async function withTimeout<T>(promise: Promise<T>, timeoutMs: number, label: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Gemini API timeout after ${timeoutMs}ms (${label})`)), timeoutMs);
  });
  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function requestGeminiModel(
  ai: GoogleGenAI,
  model: SenseiModel,
  contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>,
  timeoutMs: number
): Promise<string> {
  const thinkingLevel =
    model === 'gemini-4-hydrogen' ? ThinkingLevel.LOW : ThinkingLevel.MINIMAL;

  const response: any = await withTimeout(
    ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction: SENSEI_SYSTEM_INSTRUCTION,
        thinkingConfig: { thinkingLevel },
      },
    }),
    timeoutMs,
    model
  );
  return (response?.text || '').trim();
}

// Endpoint for AI Sensei chat (supports both JSON and SSE streaming)
app.post('/api/chat', async (req, res) => {
  const wantsStream =
    req.body?.stream === true ||
    String(req.headers.accept || '').includes('text/event-stream');

  try {
    const { message, history } = req.body || {};

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Pesan tidak boleh kosong.', code: 'EMPTY_MESSAGE' });
    }

    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: 'Kunci API Gemini belum terpasang di server. Silakan tambahkan atau pilih GEMINI_API_KEY di panel Settings > Secrets.',
        code: 'MISSING_API_KEY',
      });
    }

    const contents = buildGeminiContents(message.trim(), history);
    const now = Date.now();
    const modelCandidates: Array<{ model: SenseiModel; timeoutMs: number }> =
      now < hydrogenQuotaCooldownUntil
        ? [{ model: 'gemini-3.1-flash-lite', timeoutMs: 20000 }]
        : [
            { model: 'gemini-4-hydrogen', timeoutMs: 22000 },
            { model: 'gemini-3.1-flash-lite', timeoutMs: 20000 },
          ];

    if (wantsStream) {
      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.setHeader('X-Accel-Buffering', 'no');
      res.flushHeaders?.();

      const writeEvent = (payload: Record<string, unknown>) => {
        if (!res.writableEnded) {
          res.write(`data: ${JSON.stringify(payload)}\n\n`);
        }
      };

      let lastError: any = null;
      let streamedAnyText = false;

      for (const candidate of modelCandidates) {
        try {
          const thinkingLevel =
            candidate.model === 'gemini-4-hydrogen' ? ThinkingLevel.LOW : ThinkingLevel.MINIMAL;

          const streamResp = await withTimeout(
            ai.models.generateContentStream({
              model: candidate.model,
              contents,
              config: {
                systemInstruction: SENSEI_SYSTEM_INSTRUCTION,
                thinkingConfig: { thinkingLevel },
              },
            }),
            candidate.timeoutMs,
            candidate.model
          );

          let accumulated = '';
          for await (const chunk of streamResp) {
            const delta = typeof (chunk as any)?.text === 'string' ? (chunk as any).text : '';
            if (!delta) continue;
            accumulated += delta;
            streamedAnyText = true;
            writeEvent({ type: 'chunk', delta, model: candidate.model });
          }

          if (accumulated.trim()) {
            const reply = cleanTextFormatting(accumulated);
            writeEvent({ type: 'done', reply, source: 'gemini', model: candidate.model });
            return res.end();
          }
          lastError = new Error(`Empty stream response from ${candidate.model}`);
        } catch (err: any) {
          lastError = err;
          const classified = classifyGeminiError(err);
          console.warn(`Gemini stream error (${candidate.model}):`, classified.code, err?.message || err);

          if (candidate.model === 'gemini-4-hydrogen' && classified.status === 429) {
            hydrogenQuotaCooldownUntil = Date.now() + 10 * 60 * 1000;
          }

          // Do not switch models mid-stream if partial text was already emitted
          if (streamedAnyText) {
            writeEvent({
              type: 'error',
              error: classified.message,
              code: classified.code,
              status: classified.status,
            });
            return res.end();
          }

          const isTimeout = String(err?.message || '').toLowerCase().includes('timeout');
          if (classified.status !== 429 && classified.status !== 502 && !isTimeout) {
            writeEvent({
              type: 'error',
              error: classified.message,
              code: classified.code,
              status: classified.status,
            });
            return res.end();
          }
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

    let lastError: any = null;

    for (const candidate of modelCandidates) {
      try {
        const rawReply = await requestGeminiModel(ai, candidate.model, contents, candidate.timeoutMs);
        if (rawReply) {
          const reply = cleanTextFormatting(rawReply);
          return res.json({ reply, source: 'gemini', model: candidate.model });
        }
        lastError = new Error(`Empty response from ${candidate.model}`);
      } catch (err: any) {
        lastError = err;
        const classified = classifyGeminiError(err);
        console.warn(`Gemini API error (${candidate.model}):`, classified.code, err?.message || err);

        if (candidate.model === 'gemini-4-hydrogen' && classified.status === 429) {
          hydrogenQuotaCooldownUntil = Date.now() + 10 * 60 * 1000;
        }

        const isTimeout = String(err?.message || '').toLowerCase().includes('timeout');
        // Retry with secondary model only on quota, timeout, or transient upstream errors
        if (classified.status !== 429 && classified.status !== 502 && !isTimeout) {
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
  } catch (error: any) {
    console.error('AI chat endpoint error:', error);
    if (wantsStream && res.headersSent) {
      res.write(
        `data: ${JSON.stringify({
          type: 'error',
          error: 'Terjadi kesalahan internal saat menghubungi AI Sensei. Silakan coba lagi.',
          code: 'INTERNAL_ERROR',
          status: 500,
        })}\n\n`
      );
      return res.end();
    }
    return res.status(500).json({
      error: 'Terjadi kesalahan internal saat menghubungi AI Sensei. Silakan coba lagi.',
      code: 'INTERNAL_ERROR',
    });
  }
});

async function startServer() {
  const httpServer = http.createServer(app);

  // Serve public static assets
  app.use(express.static(path.resolve(__dirname, 'public')));

  if (isProduction) {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const isHmrDisabled = process.env.DISABLE_HMR === 'true';

    if (isHmrDisabled) {
      // Vite 8 still injects /@vite/client even with hmr: false & ws: false,
      // which attempts a WebSocket connection and throws "WebSocket closed without opened."
      // Serve a compliant WebSocket-free client stub that preserves dev CSS injection and @react-refresh exports.
      app.get('/@vite/client', (_req, res) => {
        res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        res.send(`
import "/@vite/env";

const sheetsMap = new Map();
let lastInsertedStyle;

function updateStyle(id, content) {
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement("style");
    style.setAttribute("type", "text/css");
    style.setAttribute("data-vite-dev-id", id);
    style.textContent = content;
    if (!lastInsertedStyle) {
      document.head.appendChild(style);
      setTimeout(() => {
        lastInsertedStyle = void 0;
      }, 0);
    } else {
      lastInsertedStyle.insertAdjacentElement("afterend", style);
    }
    lastInsertedStyle = style;
  } else if (style.textContent !== content) {
    style.textContent = content;
  }
  sheetsMap.set(id, style);
}

function removeStyle(id) {
  const style = sheetsMap.get(id);
  if (style) {
    document.head.removeChild(style);
    sheetsMap.delete(id);
  }
}

function createHotContext() {
  return {
    data: {},
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    decline() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}

function injectQuery(url, queryToInject) {
  if (url[0] !== "." && url[0] !== "/") return url;
  const pathname = url.replace(/[?#].*$/, "");
  const { search, hash } = new URL(url, "http://vite.dev");
  return \`\${pathname}?\${queryToInject}\${search ? "&" + search.slice(1) : ""}\${hash || ""}\`;
}

class ErrorOverlay {}

export { ErrorOverlay, createHotContext, injectQuery, removeStyle, updateStyle };
`);
      });
    }

    const { createServer } = await import('vite');
    const vite = await createServer({
      server: {
        middlewareMode: true,
        hmr: isHmrDisabled ? false : { server: httpServer },
        ws: isHmrDisabled ? false : undefined,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  httpServer.on('error', (err: NodeJS.ErrnoException) => {
    console.error(`Server failed to bind on 0.0.0.0:${PORT}:`, err.message);
    process.exit(1);
  });

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Kanji Michi Full-Stack Server listening on http://0.0.0.0:${PORT}`);
  });

  const shutdown = () => {
    httpServer.close(() => {
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

startServer();
