/**
 * Build-time Audio Generator for "Situasi Nyata"
 * Generates static .mp3 files once for dialogue lines and grammar example sentences
 * using a clean TTS provider abstraction (Gemini TTS v1beta -> WAV -> MP3 via ffmpeg).
 *
 * Supports both single-clip synthesis (synthesizeSpeech) and multi-speaker batch
 * synthesis with silence-detection + proportional DP alignment (synthesizeSpeechBatch)
 * so build-time generation stays well within API rate and daily quota limits.
 *
 * Usage: npx tsx scripts/generateSituasiAudio.ts [--force]
 */

import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { GoogleGenAI } from '@google/genai';

const execFileAsync = promisify(execFile);

export interface SynthesizeSpeechInput {
  kanaText: string;
  speakerRole: 'A' | 'B';
  outMp3Path: string;
}

const VOICE_BY_ROLE: Record<'A' | 'B', string> = {
  A: 'Kore',
  B: 'Puck',
};

let ttsClient: GoogleGenAI | null = null;

function getTtsClient(): GoogleGenAI {
  if (!ttsClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY belum disetel untuk generator audio TTS.');
    }
    ttsClient = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return ttsClient;
}

/**
 * Single-function TTS provider abstraction for one utterance.
 * Swap this function implementation if switching TTS providers later.
 */
export async function synthesizeSpeech(input: SynthesizeSpeechInput): Promise<void> {
  const ai = getTtsClient();
  const voiceName = VOICE_BY_ROLE[input.speakerRole] || 'Kore';

  const response = await ai.models.generateContent({
    model: 'gemini-3.8-flash-lite-tts',
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: input.kanaText,
            speechMetadata: {
              style: 'Natural, clear Japanese speaker at a calm conversational pace',
            },
          },
        ],
      },
    ],
    config: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName,
          },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) {
    throw new Error(`TTS tidak mengembalikan data audio untuk: ${input.kanaText}`);
  }

  const wavBuffer = Buffer.from(base64Audio, 'base64');
  const tmpWavPath = `${input.outMp3Path}.tmp.wav`;

  fs.mkdirSync(path.dirname(input.outMp3Path), { recursive: true });
  fs.writeFileSync(tmpWavPath, wavBuffer);

  try {
    await execFileAsync('ffmpeg', [
      '-y',
      '-i',
      tmpWavPath,
      '-codec:a',
      'libmp3lame',
      '-b:a',
      '64k',
      '-ar',
      '24000',
      '-ac',
      '1',
      input.outMp3Path,
    ]);
  } finally {
    if (fs.existsSync(tmpWavPath)) {
      fs.unlinkSync(tmpWavPath);
    }
  }
}

interface SpeechSegment {
  start: number;
  end: number;
}

async function getWavDuration(wavPath: string): Promise<number> {
  const { stdout } = await execFileAsync('ffprobe', [
    '-v',
    'error',
    '-show_entries',
    'format=duration',
    '-of',
    'default=noprint_wrappers=1:nokey=1',
    wavPath,
  ]);
  const val = parseFloat(stdout.trim());
  return Number.isFinite(val) && val > 0 ? val : 0;
}

async function detectSpeechSegments(
  wavPath: string,
  totalDuration: number,
  silenceMinDuration = 0.36
): Promise<SpeechSegment[]> {
  let stderrText = '';
  try {
    const res = await execFileAsync('ffmpeg', [
      '-i',
      wavPath,
      '-af',
      `silencedetect=noise=-34dB:d=${silenceMinDuration}`,
      '-f',
      'null',
      '-',
    ]);
    stderrText = res.stderr || '';
  } catch (err: any) {
    stderrText = err?.stderr || '';
  }

  const silences: Array<{ start: number; end: number }> = [];
  let currentStart: number | null = null;

  for (const line of stderrText.split('\n')) {
    const startMatch = line.match(/silence_start:\s*([0-9.]+)/);
    if (startMatch) {
      currentStart = parseFloat(startMatch[1]);
      continue;
    }
    const endMatch = line.match(/silence_end:\s*([0-9.]+)/);
    if (endMatch) {
      const endVal = parseFloat(endMatch[1]);
      if (currentStart !== null) {
        silences.push({ start: currentStart, end: endVal });
        currentStart = null;
      } else {
        silences.push({ start: 0, end: endVal });
      }
    }
  }

  if (currentStart !== null) {
    silences.push({ start: currentStart, end: totalDuration });
  }

  const segments: SpeechSegment[] = [];
  let cursor = 0;
  for (const s of silences) {
    if (s.start - cursor > 0.14) {
      segments.push({ start: cursor, end: s.start });
    }
    cursor = Math.max(cursor, s.end);
  }
  if (totalDuration - cursor > 0.14) {
    segments.push({ start: cursor, end: totalDuration });
  }

  return segments;
}

/**
 * Monotonically partition M detected speech segments into N ordered utterances
 * using dynamic programming minimizing proportional duration vs kana length mismatch.
 */
function alignSegmentsToItems(
  segments: SpeechSegment[],
  kanaTexts: string[]
): Array<{ start: number; end: number }> {
  const M = segments.length;
  const N = kanaTexts.length;

  if (M === N) {
    return segments.map((s) => ({ start: s.start, end: s.end }));
  }

  const totalDur = Math.max(
    0.1,
    segments.reduce((acc, s) => acc + (s.end - s.start), 0)
  );
  const weights = kanaTexts.map((t) =>
    Math.max(2, t.replace(/[。、？！\s・]/g, '').length)
  );
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  const targetDurations = weights.map((w) => (w / totalWeight) * totalDur);

  const prefixDur = [0];
  for (let i = 0; i < M; i++) {
    prefixDur.push(prefixDur[i] + (segments[i].end - segments[i].start));
  }

  // dp[i][j] = min cost partitioning first j segments into i items
  const INF = 1e12;
  const dp: number[][] = Array.from({ length: N + 1 }, () => Array(M + 1).fill(INF));
  const parent: number[][] = Array.from({ length: N + 1 }, () => Array(M + 1).fill(-1));
  dp[0][0] = 0;

  for (let i = 1; i <= N; i++) {
    for (let j = i; j <= M - (N - i); j++) {
      for (let prev = i - 1; prev < j; prev++) {
        const segDur = prefixDur[j] - prefixDur[prev];
        const diff = segDur - targetDurations[i - 1];
        const cost = dp[i - 1][prev] + diff * diff;
        if (cost < dp[i][j]) {
          dp[i][j] = cost;
          parent[i][j] = prev;
        }
      }
    }
  }

  const ranges: Array<{ start: number; end: number }> = Array(N);
  let cur = M;
  for (let i = N; i >= 1; i--) {
    const prev = parent[i][cur];
    if (prev < 0) {
      throw new Error(`Gagal menyelaraskan segmen audio (M=${M}, N=${N})`);
    }
    ranges[i - 1] = {
      start: segments[prev].start,
      end: segments[cur - 1].end,
    };
    cur = prev;
  }

  return ranges;
}

export async function synthesizeSpeechBatch(inputs: SynthesizeSpeechInput[]): Promise<number> {
  if (inputs.length === 0) return 0;
  if (inputs.length === 1) {
    await synthesizeSpeech(inputs[0]);
    return 1;
  }

  const ai = getTtsClient();
  const parts = inputs.map((item, idx) => ({
    text: `${item.speakerRole}: ${item.kanaText}`,
    speechMetadata: {
      speaker: item.speakerRole,
      style:
        idx < inputs.length - 1
          ? 'Speak naturally and steadily in Japanese without pausing mid-turn, then leave a clear 2-second silent pause at the end.'
          : 'Speak naturally and steadily in Japanese.',
    },
  }));

  const response = await ai.models.generateContent({
    model: 'gemini-3.8-flash-tts',
    contents: [{ role: 'user', parts }],
    config: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        multiSpeakerVoiceConfig: {
          speakerVoiceConfigs: [
            {
              speaker: 'A',
              voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE_BY_ROLE.A } },
            },
            {
              speaker: 'B',
              voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE_BY_ROLE.B } },
            },
          ],
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) {
    throw new Error('Batch TTS tidak mengembalikan data audio');
  }

  const tmpWavPath = path.resolve(process.cwd(), 'tmp_batch_tts.wav');
  fs.writeFileSync(tmpWavPath, Buffer.from(base64Audio, 'base64'));

  try {
    const totalDur = await getWavDuration(tmpWavPath);
    let segments = await detectSpeechSegments(tmpWavPath, totalDur, 0.36);

    if (segments.length < inputs.length) {
      segments = await detectSpeechSegments(tmpWavPath, totalDur, 0.22);
    }
    if (segments.length < inputs.length) {
      segments = await detectSpeechSegments(tmpWavPath, totalDur, 0.14);
    }

    let ranges: Array<{ start: number; end: number }>;
    if (segments.length >= inputs.length) {
      ranges = alignSegmentsToItems(
        segments,
        inputs.map((i) => i.kanaText)
      );
    } else {
      // Fallback proportional slicing if audio had minimal pauses
      const weights = inputs.map((i) =>
        Math.max(2, i.kanaText.replace(/[。、？！\s・]/g, '').length)
      );
      const sumW = weights.reduce((a, b) => a + b, 0);
      let t = 0;
      ranges = weights.map((w) => {
        const dur = (w / sumW) * totalDur;
        const r = { start: t, end: t + dur };
        t += dur;
        return r;
      });
    }

    for (let i = 0; i < inputs.length; i++) {
      const target = inputs[i];
      const padStart = Math.max(0, ranges[i].start - 0.08);
      const padEnd = Math.min(totalDur, ranges[i].end + 0.08);
      fs.mkdirSync(path.dirname(target.outMp3Path), { recursive: true });
      await execFileAsync('ffmpeg', [
        '-y',
        '-i',
        tmpWavPath,
        '-ss',
        padStart.toFixed(3),
        '-to',
        padEnd.toFixed(3),
        '-codec:a',
        'libmp3lame',
        '-b:a',
        '64k',
        '-ar',
        '24000',
        '-ac',
        '1',
        target.outMp3Path,
      ]);
    }
    return inputs.length;
  } finally {
    if (fs.existsSync(tmpWavPath)) {
      fs.unlinkSync(tmpWavPath);
    }
  }
}

async function main() {
  const dataPath = path.resolve(process.cwd(), 'src/data/situasiData.json');
  const audioDir = path.resolve(process.cwd(), 'public/audio/situasi');
  const force = process.argv.includes('--force');

  if (!fs.existsSync(dataPath)) {
    console.error('File src/data/situasiData.json tidak ditemukan. Jalankan generateSituasi.ts dulu.');
    process.exit(1);
  }

  const situations: any[] = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  fs.mkdirSync(audioDir, { recursive: true });

  interface ClipTask {
    kanaText: string;
    speakerRole: 'A' | 'B';
    filename: string;
    publicUrl: string;
    outPath: string;
    assign: (url: string) => void;
  }

  const tasks: ClipTask[] = [];

  for (const sit of situations) {
    const sitCode = String(sit.order).padStart(2, '0');

    (sit.dialogue || []).forEach((line: any, idx: number) => {
      const lineNum = String(idx + 1).padStart(2, '0');
      const filename = `situasi-${sitCode}-line-${lineNum}.mp3`;
      const publicUrl = `/audio/situasi/${filename}`;
      tasks.push({
        kanaText: line.kana,
        speakerRole: line.speakerRole === 'B' ? 'B' : 'A',
        filename,
        publicUrl,
        outPath: path.join(audioDir, filename),
        assign: (url) => {
          line.audio = url;
        },
      });
    });

    (sit.grammar || []).forEach((gram: any, gIdx: number) => {
      const gramNum = String(gIdx + 1).padStart(2, '0');
      (gram.examples || []).forEach((ex: any, eIdx: number) => {
        const exNum = String(eIdx + 1).padStart(2, '0');
        const filename = `situasi-${sitCode}-gram-${gramNum}-ex-${exNum}.mp3`;
        const publicUrl = `/audio/situasi/${filename}`;
        tasks.push({
          kanaText: ex.kana,
          speakerRole: eIdx % 2 === 0 ? 'A' : 'B',
          filename,
          publicUrl,
          outPath: path.join(audioDir, filename),
          assign: (url) => {
            ex.audio = url;
          },
        });
      });
    });
  }

  const pendingTasks: ClipTask[] = [];
  let skippedCount = 0;

  for (const task of tasks) {
    if (!force && fs.existsSync(task.outPath) && fs.statSync(task.outPath).size > 500) {
      task.assign(task.publicUrl);
      skippedCount++;
    } else {
      pendingTasks.push(task);
    }
  }

  console.log(
    `Total klip: ${tasks.length} | Sudah ada: ${skippedCount} | Perlu dibuat: ${pendingTasks.length}`
  );

  const BATCH_SIZE = 17;
  let generatedCount = 0;
  let failedCount = 0;

  for (let i = 0; i < pendingTasks.length; i += BATCH_SIZE) {
    const batch = pendingTasks.slice(i, i + BATCH_SIZE);
    const batchIdx = Math.floor(i / BATCH_SIZE) + 1;
    const totalBatches = Math.ceil(pendingTasks.length / BATCH_SIZE);
    console.log(`[BATCH ${batchIdx}/${totalBatches}] Mensintesis ${batch.length} klip...`);

    try {
      const count = await synthesizeSpeechBatch(
        batch.map((t) => ({
          kanaText: t.kanaText,
          speakerRole: t.speakerRole,
          outMp3Path: t.outPath,
        }))
      );
      batch.forEach((t) => {
        if (fs.existsSync(t.outPath) && fs.statSync(t.outPath).size > 500) {
          t.assign(t.publicUrl);
        }
      });
      generatedCount += count;
      // Persist after every batch so progress is never lost
      fs.writeFileSync(dataPath, JSON.stringify(situations, null, 2) + '\n', 'utf8');
      console.log(`[BATCH ${batchIdx}/${totalBatches}] OK (${count} file tersimpan).`);
    } catch (err: any) {
      console.error(`[BATCH ${batchIdx}/${totalBatches}] Gagal:`, err?.message || err);
      failedCount += batch.length;
    }

    if (i + BATCH_SIZE < pendingTasks.length) {
      console.log('Menunggu 22 detik untuk batas RPM...');
      await new Promise((r) => setTimeout(r, 22000));
    }
  }

  fs.writeFileSync(dataPath, JSON.stringify(situations, null, 2) + '\n', 'utf8');
  console.log(
    `Selesai: generated=${generatedCount}, skipped=${skippedCount}, failed=${failedCount}, total=${tasks.length}`
  );
  if (failedCount > 0) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
