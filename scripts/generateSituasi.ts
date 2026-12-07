/**
 * Build-time AI Content Generator & Schema Validator for "Situasi Nyata"
 * Generates 10 original Japanese real-life situation lessons using @google/genai,
 * validates structure, counts, and pure-kana alignment, and writes src/data/situasiData.json.
 *
 * Usage: npx tsx scripts/generateSituasi.ts
 */

import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';

interface SituasiSpec {
  id: string;
  order: number;
  title: string;
  level: 'N5' | 'N4';
  icon: string;
  targetGrammar: string;
}

const SITUASI_SPECS: SituasiSpec[] = [
  {
    id: 'situasi-01',
    order: 1,
    title: 'Perkenalan diri',
    level: 'N5',
    icon: 'user-round',
    targetGrammar: 'KB1 は KB2 です (identitas/asal) dan 〜から来ました',
  },
  {
    id: 'situasi-02',
    order: 2,
    title: 'Di stasiun dan naik kereta',
    level: 'N5',
    icon: 'train-front',
    targetGrammar: '〜までどのぐらいかかりますか dan 〜番線 / 〜に乗ります',
  },
  {
    id: 'situasi-03',
    order: 3,
    title: 'Di konbini',
    level: 'N5',
    icon: 'store',
    targetGrammar: '〜をください / 〜をお願いします dan 〜はありますか',
  },
  {
    id: 'situasi-04',
    order: 4,
    title: 'Di restoran',
    level: 'N5',
    icon: 'utensils',
    targetGrammar: '〜にします dan 〜をひとつ（ふたつ）お願いします',
  },
  {
    id: 'situasi-05',
    order: 5,
    title: 'Belanja pakaian',
    level: 'N5',
    icon: 'shopping-bag',
    targetGrammar: '〜てみてもいいですか dan 〜すぎます / ほかのサイズ',
  },
  {
    id: 'situasi-06',
    order: 6,
    title: 'Tanya arah',
    level: 'N5',
    icon: 'map-pin',
    targetGrammar: '〜をまっすぐ行ってください dan 〜の隣 / 角を右（左）へ曲がる',
  },
  {
    id: 'situasi-07',
    order: 7,
    title: 'Di klinik atau apotek',
    level: 'N4',
    icon: 'stethoscope',
    targetGrammar: '〜んです (menjelaskan kondisi) dan 〜たほうがいいです',
  },
  {
    id: 'situasi-08',
    order: 8,
    title: 'Mencari tempat tinggal',
    level: 'N4',
    icon: 'home',
    targetGrammar: '〜ことができますか dan 〜てみます (mencoba/melihat unit)',
  },
  {
    id: 'situasi-09',
    order: 9,
    title: 'Kerja paruh waktu (baito)',
    level: 'N4',
    icon: 'briefcase',
    targetGrammar: '〜ていただけますか dan 〜なければなりません',
  },
  {
    id: 'situasi-10',
    order: 10,
    title: 'Telepon dan janji',
    level: 'N4',
    icon: 'phone',
    targetGrammar: '〜つもりです dan 〜てもよろしいですか',
  },
];

const KANJI_REGEX = /[\u4e00-\u9faf々〆〇]/;
const KANA_REGEX = /[ぁ-んァ-ヶ]/;

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    goal: { type: Type.STRING, description: 'Satu kalimat tujuan belajar dalam bahasa Indonesia.' },
    vocab: {
      type: Type.ARRAY,
      description: '8 sampai 12 kosakata relevan untuk situasi ini.',
      items: {
        type: Type.OBJECT,
        properties: {
          kanji: { type: Type.STRING, description: 'Penulisan standar kata (kanji atau kana jika memang tidak berkanji).' },
          kana: { type: Type.STRING, description: 'HANYA hiragana atau katakana murni tanpa huruf kanji.' },
          romaji: { type: Type.STRING },
          id: { type: Type.STRING, description: 'Arti dalam bahasa Indonesia.' },
        },
        required: ['kanji', 'kana', 'romaji', 'id'],
      },
    },
    grammar: {
      type: Type.ARRAY,
      description: '1 sampai 2 pola tata bahasa dengan penjelasan singkat dan tepat 2 contoh kalimat.',
      items: {
        type: Type.OBJECT,
        properties: {
          pattern: { type: Type.STRING },
          explain: { type: Type.STRING, description: 'Penjelasan ringkas bahasa Indonesia.' },
          examples: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                ja: { type: Type.STRING },
                kana: { type: Type.STRING, description: 'Bacaan hiragana/katakana penuh tanpa kanji.' },
                id: { type: Type.STRING },
              },
              required: ['ja', 'kana', 'id'],
            },
          },
        },
        required: ['pattern', 'explain', 'examples'],
      },
    },
    dialogue: {
      type: Type.ARRAY,
      description: 'Dialog natural 6 sampai 10 baris antara dua pembicara (A dan B).',
      items: {
        type: Type.OBJECT,
        properties: {
          speaker: { type: Type.STRING, description: 'Nama atau peran pembicara.' },
          speakerRole: { type: Type.STRING, description: 'Harus tepat "A" atau "B".' },
          ja: { type: Type.STRING },
          kana: { type: Type.STRING, description: 'Bacaan hiragana/katakana penuh tanpa kanji.' },
          romaji: { type: Type.STRING },
          id: { type: Type.STRING },
        },
        required: ['speaker', 'speakerRole', 'ja', 'kana', 'romaji', 'id'],
      },
    },
    quiz: {
      type: Type.ARRAY,
      description: '4 sampai 5 soal latihan berbasis dialog: campuran multiple-choice dan sentence-order.',
      items: {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING, description: '"multiple-choice" atau "sentence-order"' },
          question: { type: Type.STRING, description: 'Diisi untuk multiple-choice.' },
          options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Tepat 4 opsi untuk multiple-choice.',
          },
          answerIndex: { type: Type.INTEGER, description: 'Indeks 0-3 untuk multiple-choice.' },
          prompt: { type: Type.STRING, description: 'Instruksi susun kalimat dalam bahasa Indonesia untuk sentence-order.' },
          correctTokens: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Potongan kata urut yang benar (3 sampai 7 potongan) untuk sentence-order.',
          },
          translationId: { type: Type.STRING, description: 'Arti kalimat target untuk sentence-order.' },
          explanation: { type: Type.STRING, description: 'Pembahasan singkat dalam bahasa Indonesia.' },
        },
        required: ['type', 'explanation'],
      },
    },
    phrases: {
      type: Type.ARRAY,
      description: '3 sampai 5 frasa berguna untuk situasi tersebut.',
      items: {
        type: Type.OBJECT,
        properties: {
          ja: { type: Type.STRING },
          kana: { type: Type.STRING, description: 'Bacaan hiragana/katakana penuh tanpa kanji.' },
          romaji: { type: Type.STRING },
          id: { type: Type.STRING },
        },
        required: ['ja', 'kana', 'romaji', 'id'],
      },
    },
  },
  required: ['goal', 'vocab', 'grammar', 'dialogue', 'quiz', 'phrases'],
};

function nonEmpty(val: unknown): val is string {
  return typeof val === 'string' && val.trim().length > 0;
}

function validatePureKana(kana: string, label: string, errors: string[]) {
  if (!nonEmpty(kana)) {
    errors.push(`${label}: kana kosong`);
    return;
  }
  if (KANJI_REGEX.test(kana)) {
    errors.push(`${label}: kana masih mengandung huruf kanji (${kana})`);
  }
  if (!KANA_REGEX.test(kana)) {
    errors.push(`${label}: kana tidak mengandung huruf hiragana/katakana (${kana})`);
  }
}

function shuffleDeterministic(arr: string[], seedIndex: number): string[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = (i * 3 + seedIndex + 1) % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  if (copy.length >= 2 && copy.every((v, idx) => v === arr[idx])) {
    [copy[0], copy[copy.length - 1]] = [copy[copy.length - 1], copy[0]];
  }
  return copy;
}

function normalizeAndValidate(raw: any, spec: SituasiSpec): { ok: boolean; errors: string[]; data?: any } {
  const errors: string[] = [];

  if (!raw || typeof raw !== 'object') {
    return { ok: false, errors: ['Output bukan object JSON'] };
  }

  if (!nonEmpty(raw.goal)) {
    errors.push('goal kosong');
  }

  if (!Array.isArray(raw.vocab) || raw.vocab.length < 8 || raw.vocab.length > 12) {
    errors.push(`vocab harus 8-12 item (dapat ${Array.isArray(raw.vocab) ? raw.vocab.length : 0})`);
  } else {
    raw.vocab.forEach((v: any, idx: number) => {
      if (!nonEmpty(v?.kanji) || !nonEmpty(v?.romaji) || !nonEmpty(v?.id)) {
        errors.push(`vocab[${idx}] memiliki field kosong`);
      }
      validatePureKana(v?.kana, `vocab[${idx}]`, errors);
    });
  }

  if (!Array.isArray(raw.grammar) || raw.grammar.length < 1 || raw.grammar.length > 2) {
    errors.push(`grammar harus 1-2 item (dapat ${Array.isArray(raw.grammar) ? raw.grammar.length : 0})`);
  } else {
    raw.grammar.forEach((g: any, gIdx: number) => {
      if (!nonEmpty(g?.pattern) || !nonEmpty(g?.explain)) {
        errors.push(`grammar[${gIdx}] pattern atau explain kosong`);
      }
      if (!Array.isArray(g?.examples) || g.examples.length !== 2) {
        errors.push(`grammar[${gIdx}].examples harus tepat 2 kalimat`);
      } else {
        g.examples.forEach((ex: any, eIdx: number) => {
          if (!nonEmpty(ex?.ja) || !nonEmpty(ex?.id)) {
            errors.push(`grammar[${gIdx}].examples[${eIdx}] ja/id kosong`);
          }
          validatePureKana(ex?.kana, `grammar[${gIdx}].examples[${eIdx}]`, errors);
        });
      }
    });
  }

  if (!Array.isArray(raw.dialogue) || raw.dialogue.length < 6 || raw.dialogue.length > 10) {
    errors.push(`dialogue harus 6-10 baris (dapat ${Array.isArray(raw.dialogue) ? raw.dialogue.length : 0})`);
  } else {
    const roles = new Set<string>();
    raw.dialogue.forEach((line: any, lIdx: number) => {
      const role = line?.speakerRole === 'A' || line?.speakerRole === 'B' ? line.speakerRole : lIdx % 2 === 0 ? 'A' : 'B';
      roles.add(role);
      line.speakerRole = role;
      if (!nonEmpty(line?.speaker) || !nonEmpty(line?.ja) || !nonEmpty(line?.romaji) || !nonEmpty(line?.id)) {
        errors.push(`dialogue[${lIdx}] field kosong`);
      }
      validatePureKana(line?.kana, `dialogue[${lIdx}]`, errors);
    });
    if (!roles.has('A') || !roles.has('B')) {
      errors.push('dialogue harus memiliki 2 pembicara (role A dan B)');
    }
  }

  const normalizedQuiz: any[] = [];
  if (!Array.isArray(raw.quiz) || raw.quiz.length < 4 || raw.quiz.length > 5) {
    errors.push(`quiz harus 4-5 soal (dapat ${Array.isArray(raw.quiz) ? raw.quiz.length : 0})`);
  } else {
    let mcCount = 0;
    let orderCount = 0;
    raw.quiz.forEach((q: any, qIdx: number) => {
      if (!nonEmpty(q?.explanation)) {
        errors.push(`quiz[${qIdx}] explanation kosong`);
      }
      if (q?.type === 'multiple-choice') {
        mcCount++;
        if (
          !nonEmpty(q?.question) ||
          !Array.isArray(q?.options) ||
          q.options.length !== 4 ||
          q.options.some((o: any) => !nonEmpty(o)) ||
          typeof q?.answerIndex !== 'number' ||
          q.answerIndex < 0 ||
          q.answerIndex > 3
        ) {
          errors.push(`quiz[${qIdx}] multiple-choice tidak valid`);
        } else {
          normalizedQuiz.push({
            type: 'multiple-choice',
            question: q.question.trim(),
            options: q.options.map((o: string) => o.trim()),
            answerIndex: q.answerIndex,
            explanation: q.explanation.trim(),
          });
        }
      } else if (q?.type === 'sentence-order') {
        orderCount++;
        if (
          !nonEmpty(q?.prompt) ||
          !Array.isArray(q?.correctTokens) ||
          q.correctTokens.length < 3 ||
          q.correctTokens.length > 8 ||
          q.correctTokens.some((t: any) => !nonEmpty(t))
        ) {
          errors.push(`quiz[${qIdx}] sentence-order tidak valid`);
        } else {
          const cleanTokens = q.correctTokens.map((t: string) => t.trim());
          normalizedQuiz.push({
            type: 'sentence-order',
            prompt: q.prompt.trim(),
            correctTokens: cleanTokens,
            tokens: shuffleDeterministic(cleanTokens, qIdx + spec.order),
            translationId: nonEmpty(q.translationId) ? q.translationId.trim() : cleanTokens.join(' '),
            explanation: q.explanation.trim(),
          });
        }
      } else {
        errors.push(`quiz[${qIdx}] tipe tidak dikenal: ${q?.type}`);
      }
    });
    if (mcCount < 2 || orderCount < 1) {
      errors.push(`quiz harus memuat minimal 2 multiple-choice dan 1 sentence-order (mc=${mcCount}, order=${orderCount})`);
    }
  }

  if (!Array.isArray(raw.phrases) || raw.phrases.length < 3 || raw.phrases.length > 5) {
    errors.push(`phrases harus 3-5 frasa (dapat ${Array.isArray(raw.phrases) ? raw.phrases.length : 0})`);
  } else {
    raw.phrases.forEach((p: any, pIdx: number) => {
      if (!nonEmpty(p?.ja) || !nonEmpty(p?.romaji) || !nonEmpty(p?.id)) {
        errors.push(`phrases[${pIdx}] field kosong`);
      }
      validatePureKana(p?.kana, `phrases[${pIdx}]`, errors);
    });
  }

  if (errors.length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    errors: [],
    data: {
      id: spec.id,
      order: spec.order,
      title: spec.title,
      level: spec.level,
      icon: spec.icon,
      goal: raw.goal.trim(),
      vocab: raw.vocab.map((v: any) => ({
        kanji: v.kanji.trim(),
        kana: v.kana.trim(),
        romaji: v.romaji.trim(),
        id: v.id.trim(),
      })),
      grammar: raw.grammar.map((g: any) => ({
        pattern: g.pattern.trim(),
        explain: g.explain.trim(),
        examples: g.examples.map((ex: any) => ({
          ja: ex.ja.trim(),
          kana: ex.kana.trim(),
          id: ex.id.trim(),
        })),
      })),
      dialogue: raw.dialogue.map((line: any) => ({
        speaker: line.speaker.trim(),
        speakerRole: line.speakerRole,
        ja: line.ja.trim(),
        kana: line.kana.trim(),
        romaji: line.romaji.trim(),
        id: line.id.trim(),
      })),
      quiz: normalizedQuiz,
      phrases: raw.phrases.map((p: any) => ({
        ja: p.ja.trim(),
        kana: p.kana.trim(),
        romaji: p.romaji.trim(),
        id: p.id.trim(),
      })),
      reviewed: false,
    },
  };
}

async function generateOneSituation(ai: GoogleGenAI, spec: SituasiSpec): Promise<any> {
  let lastErrors: string[] = [];
  const modelsToTry = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'] as const;

  for (let attempt = 1; attempt <= 6; attempt++) {
    const model = attempt <= 3 ? modelsToTry[0] : modelsToTry[1];
    const retryNote =
      lastErrors.length > 0
        ? `\nPERBAIKI KESALAHAN VALIDASI BERIKUT DARI PERCOBAAN SEBELUMNYA:\n- ${lastErrors.join('\n- ')}\n`
        : '';

    const prompt = `Buat materi belajar bahasa Jepang ORISINAL (tidak menyalin buku teks mana pun) dalam format JSON.

Spesifikasi Situasi #${spec.order}:
- Topik: ${spec.title}
- Level JLPT: ${spec.level}
- Pola tata bahasa target: ${spec.targetGrammar}
- Jumlah kosakata: tepat 10 kata (wajib antara 8 sampai 12)
- Tata bahasa: tepat 2 pola sesuai target, penjelasan singkat dalam bahasa Indonesia, masing-masing tepat 2 contoh kalimat buatan sendiri
- Dialog: tepat 8 baris (wajib antara 6 sampai 10), dua pembicara bergantian dengan speakerRole "A" dan "B", natural dan sesuai situasi di Jepang masa kini
- Soal latihan: tepat 4 atau 5 soal BERDASARKAN DIALOG DI ATAS, wajib terdiri dari 3 soal "multiple-choice" (4 opsi) dan 1-2 soal "sentence-order" (susun kata menjadi kalimat utuh dari dialog/pola)
- Frasa berguna: tepat 4 frasa (wajib antara 3 sampai 5)

ATURAN KETAT:
1. Semua field "kana" WAJIB HANYA menggunakan hiragana dan katakana murni (boleh tanda baca Jepang seperti 。、？ dan spasi). DILARANG keras ada huruf kanji apa pun di field "kana".
2. Pastikan bacaan hiragana di "kana" akurat untuk setiap kanji di "ja" dan "kanji" (termasuk angka seperti 一つ=ひとつ, 二番線=にばんせん, 10分=じゅっぷん).
3. Semua arti dan penjelasan menggunakan bahasa Indonesia yang alami dan jelas.
${retryNote}`;

    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          systemInstruction:
            'Anda adalah penulis kurikulum bahasa Jepang independen untuk pembelajar Indonesia. Buat materi orisinal yang akurat, sopan, dan valid sesuai skema JSON.',
          responseMimeType: 'application/json',
          responseSchema: RESPONSE_SCHEMA,
          thinkingConfig: {
            thinkingLevel: model === 'gemini-3.1-flash-lite' ? ThinkingLevel.MINIMAL : ThinkingLevel.LOW,
          },
        },
      });

      const rawText = (response.text || '').trim();
      const parsed = JSON.parse(rawText);
      const result = normalizeAndValidate(parsed, spec);
      if (result.ok) {
        return result.data;
      }
      lastErrors = result.errors;
      console.warn(`[${spec.id}] Attempt ${attempt} (${model}) validation failed:`, lastErrors.join('; '));
    } catch (err: any) {
      const msg = err?.message || String(err);
      lastErrors = [`API/JSON error (${model}): ${msg}`];
      console.warn(`[${spec.id}] Attempt ${attempt} (${model}) error:`, msg);
      const waitMs = Math.min(8000, 1500 * attempt);
      await new Promise((r) => setTimeout(r, waitMs));
    }
  }

  throw new Error(`Gagal membuat situasi ${spec.id} setelah 6 percobaan: ${lastErrors.join(' | ')}`);
}

async function main() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('Error: GEMINI_API_KEY belum tersedia di environment.');
    process.exit(1);
  }

  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const outPath = path.resolve(process.cwd(), 'src/data/situasiData.json');
  const existing: any[] = fs.existsSync(outPath)
    ? JSON.parse(fs.readFileSync(outPath, 'utf8'))
    : [];
  const existingMap = new Map(existing.map((item) => [item.id, item]));
  const force = process.argv.includes('--force');

  const results: any[] = [];
  for (const spec of SITUASI_SPECS) {
    if (!force && existingMap.has(spec.id)) {
      const check = normalizeAndValidate(existingMap.get(spec.id), spec);
      if (check.ok) {
        console.log(`[SKIP] ${spec.id} (${spec.title}) sudah valid.`);
        results.push(existingMap.get(spec.id));
        continue;
      }
    }
    console.log(`[GEN] Membuat ${spec.id}: ${spec.title} (${spec.level})...`);
    const generated = await generateOneSituation(ai, spec);
    results.push(generated);
    // Incremental write for safety
    fs.writeFileSync(outPath, JSON.stringify(results, null, 2) + '\n', 'utf8');
    console.log(`[OK] ${spec.id} selesai (vocab=${generated.vocab.length}, dialogue=${generated.dialogue.length}, quiz=${generated.quiz.length}).`);
  }

  results.sort((a, b) => a.order - b.order);
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2) + '\n', 'utf8');
  console.log(`\nBerhasil menyimpan ${results.length} situasi ke ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
