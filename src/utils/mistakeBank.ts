/**
 * Centralized Mistake Bank ("Perlu Diulang") Store
 * Persisted in localStorage under key `km_mistakes`.
 * Tracks wrong answers across Kanji, Hiragana/Katakana, and JLPT quizzes.
 * Two consecutive correct answers during review remove an item from the bank.
 */

import { KANJI_DATA } from '../data/kanjiData';
import { VOCABULARY_DATA } from '../data/vocabularyData';
import { HIRAGANA_DATA, KATAKANA_DATA } from '../data/kanaData';
import { GRAMMAR_DATA } from '../data/grammarData';
import { JLPT_QUESTIONS } from '../data/jlptData';

export const STORAGE_KEY_MISTAKES = 'km_mistakes';
export const MISTAKES_UPDATED_EVENT = 'km:mistakes-updated';

export type MistakeItemType =
  | 'kanji'
  | 'vocab'
  | 'hiragana'
  | 'katakana'
  | 'grammar'
  | 'jlpt';

export interface MistakeEntry {
  id: string;
  type: MistakeItemType;
  wrongCount: number;
  streakCorrect: number;
  lastWrongAt: string; // ISO timestamp
}

export type MistakeMap = Record<string, MistakeEntry>;

export interface ResolvedMistakeQuizItem {
  key: string;
  id: string;
  type: MistakeItemType;
  label: string;
  promptTitle: string;
  promptMain: string;
  promptSub?: string;
  audioText?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  wrongCount: number;
  streakCorrect: number;
}

const VALID_TYPES: MistakeItemType[] = [
  'kanji',
  'vocab',
  'hiragana',
  'katakana',
  'grammar',
  'jlpt',
];

export function makeMistakeKey(type: MistakeItemType, id: string): string {
  return `${type}:${id}`;
}

function emitMistakesUpdated(): void {
  try {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(MISTAKES_UPDATED_EVENT));
    }
  } catch {}
}

export function getMistakeMap(): MistakeMap {
  try {
    if (typeof localStorage === 'undefined') return {};
    const raw = localStorage.getItem(STORAGE_KEY_MISTAKES);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, Partial<MistakeEntry>>;
    if (!parsed || typeof parsed !== 'object') return {};

    const clean: MistakeMap = {};
    for (const [key, val] of Object.entries(parsed)) {
      if (!val || typeof val !== 'object') continue;
      if (typeof val.id !== 'string' || !val.id.trim()) continue;
      if (!VALID_TYPES.includes(val.type as MistakeItemType)) continue;
      const canonicalKey = makeMistakeKey(val.type as MistakeItemType, val.id);
      clean[canonicalKey] = {
        id: val.id,
        type: val.type as MistakeItemType,
        wrongCount: Math.max(1, Math.round(Number(val.wrongCount) || 1)),
        streakCorrect: Math.max(0, Math.round(Number(val.streakCorrect) || 0)),
        lastWrongAt:
          typeof val.lastWrongAt === 'string' && val.lastWrongAt
            ? val.lastWrongAt
            : new Date().toISOString(),
      };
    }
    return clean;
  } catch {
    return {};
  }
}

function saveMistakeMap(map: MistakeMap): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(STORAGE_KEY_MISTAKES, JSON.stringify(map));
    emitMistakesUpdated();
  } catch (e) {
    console.warn('Failed to save km_mistakes', e);
  }
}

/**
 * Returns all mistakes sorted by highest wrongCount first,
 * then newest lastWrongAt.
 */
export function getMistakesSorted(): MistakeEntry[] {
  return Object.values(getMistakeMap()).sort((a, b) => {
    if (b.wrongCount !== a.wrongCount) return b.wrongCount - a.wrongCount;
    return b.lastWrongAt.localeCompare(a.lastWrongAt);
  });
}

export function getMistakeCount(): number {
  return Object.keys(getMistakeMap()).length;
}

/**
 * Records a wrong answer in normal quizzes/practice.
 */
export function recordMistake(type: MistakeItemType, id: string): MistakeEntry | null {
  const cleanId = id?.trim();
  if (!cleanId) return null;
  const map = getMistakeMap();
  const key = makeMistakeKey(type, cleanId);
  const existing = map[key];
  const entry: MistakeEntry = {
    id: cleanId,
    type,
    wrongCount: (existing?.wrongCount || 0) + 1,
    streakCorrect: 0,
    lastWrongAt: new Date().toISOString(),
  };
  map[key] = entry;
  saveMistakeMap(map);
  return entry;
}

/**
 * Records the result of reviewing an item inside "Latih Kesalahan" or Quick Session.
 * Returns { removed, entry } so UI can show feedback.
 */
export function recordMistakeReviewResult(
  type: MistakeItemType,
  id: string,
  isCorrect: boolean
): { removed: boolean; entry: MistakeEntry | null } {
  const cleanId = id?.trim();
  if (!cleanId) return { removed: false, entry: null };

  const map = getMistakeMap();
  const key = makeMistakeKey(type, cleanId);
  const existing = map[key];

  if (!existing) {
    if (!isCorrect) {
      const created = recordMistake(type, cleanId);
      return { removed: false, entry: created };
    }
    return { removed: false, entry: null };
  }

  if (isCorrect) {
    const nextStreak = existing.streakCorrect + 1;
    if (nextStreak >= 2) {
      delete map[key];
      saveMistakeMap(map);
      return { removed: true, entry: null };
    }
    const updated: MistakeEntry = { ...existing, streakCorrect: nextStreak };
    map[key] = updated;
    saveMistakeMap(map);
    return { removed: false, entry: updated };
  }

  const updated: MistakeEntry = {
    ...existing,
    wrongCount: existing.wrongCount + 1,
    streakCorrect: 0,
    lastWrongAt: new Date().toISOString(),
  };
  map[key] = updated;
  saveMistakeMap(map);
  return { removed: false, entry: updated };
}

export function clearMistake(type: MistakeItemType, id: string): void {
  const map = getMistakeMap();
  const key = makeMistakeKey(type, id);
  if (map[key]) {
    delete map[key];
    saveMistakeMap(map);
  }
}

export function clearAllMistakes(): void {
  saveMistakeMap({});
}

export function getMistakeTypeLabel(type: MistakeItemType): string {
  switch (type) {
    case 'kanji':
      return 'Kanji';
    case 'vocab':
      return 'Kosakata';
    case 'hiragana':
      return 'Hiragana';
    case 'katakana':
      return 'Katakana';
    case 'grammar':
      return 'Tata Bahasa';
    case 'jlpt':
      return 'JLPT';
  }
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildOptions(correct: string, pool: string[]): { options: string[]; correctIndex: number } {
  const uniqueWrong = Array.from(
    new Set(pool.filter((p) => p && p !== correct))
  );
  const picked = shuffle(uniqueWrong).slice(0, 3);
  const options = shuffle([correct, ...picked]);
  return { options, correctIndex: options.indexOf(correct) };
}

export function getMistakeDisplayMeta(entry: MistakeEntry): {
  title: string;
  subtitle: string;
  meaning: string;
} {
  const key = makeMistakeKey(entry.type, entry.id);
  if (entry.type === 'kanji') {
    const k = KANJI_DATA.find((item) => item.id === entry.id || item.kanji === entry.id);
    if (k) {
      return {
        title: k.kanji,
        subtitle: k.primaryReading || [...k.kunyomi, ...k.onyomi].slice(0, 2).join(' · '),
        meaning: k.meaningId,
      };
    }
  }
  if (entry.type === 'vocab') {
    const v = VOCABULARY_DATA.find((item) => item.id === entry.id);
    if (v) {
      return {
        title: v.kanji || v.hiragana,
        subtitle: v.hiragana,
        meaning: v.meaningId,
      };
    }
  }
  if (entry.type === 'hiragana') {
    const h = HIRAGANA_DATA.find((item) => item.char === entry.id || item.romaji === entry.id);
    if (h) {
      return {
        title: h.char,
        subtitle: `Hiragana · ${h.category}`,
        meaning: h.romaji,
      };
    }
  }
  if (entry.type === 'katakana') {
    const k = KATAKANA_DATA.find((item) => item.char === entry.id || item.romaji === entry.id);
    if (k) {
      return {
        title: k.char,
        subtitle: `Katakana · ${k.category}`,
        meaning: k.romaji,
      };
    }
  }
  if (entry.type === 'grammar') {
    const g = GRAMMAR_DATA.find((item) => item.id === entry.id);
    if (g) {
      return {
        title: g.pattern,
        subtitle: `JLPT ${g.level}`,
        meaning: g.meaningId,
      };
    }
  }
  if (entry.type === 'jlpt') {
    const q = JLPT_QUESTIONS.find((item) => item.id === entry.id);
    if (q) {
      return {
        title: q.prompt.replace(/<\/?u>/g, '').slice(0, 48) + (q.prompt.length > 48 ? '…' : ''),
        subtitle: `JLPT ${q.level} · ${q.category}`,
        meaning: q.options[q.correctIndex] || '',
      };
    }
  }
  return {
    title: entry.id,
    subtitle: getMistakeTypeLabel(entry.type),
    meaning: key,
  };
}

/**
 * Resolves a MistakeEntry into a playable multiple-choice quiz item.
 * Returns null if the referenced item no longer exists in static datasets.
 */
export function resolveMistakeQuizItem(entry: MistakeEntry): ResolvedMistakeQuizItem | null {
  const key = makeMistakeKey(entry.type, entry.id);

  if (entry.type === 'kanji') {
    const k = KANJI_DATA.find((item) => item.id === entry.id || item.kanji === entry.id);
    if (!k) return null;
    const { options, correctIndex } = buildOptions(
      k.meaningId,
      KANJI_DATA.filter((x) => x.level === k.level && x.id !== k.id).map((x) => x.meaningId)
    );
    return {
      key,
      id: entry.id,
      type: 'kanji',
      label: `Kanji ${k.level}`,
      promptTitle: 'Apa arti kanji ini?',
      promptMain: k.kanji,
      promptSub: k.primaryReading || [...k.kunyomi, ...k.onyomi].slice(0, 2).join(' · '),
      audioText: k.primaryReading || k.kanji,
      options,
      correctIndex,
      explanation: `${k.kanji} berarti "${k.meaningId}". Onyomi: ${k.onyomi.join(', ') || '-'} · Kunyomi: ${k.kunyomi.join(', ') || '-'}.`,
      wrongCount: entry.wrongCount,
      streakCorrect: entry.streakCorrect,
    };
  }

  if (entry.type === 'vocab') {
    const v = VOCABULARY_DATA.find((item) => item.id === entry.id);
    if (!v) return null;
    const { options, correctIndex } = buildOptions(
      v.meaningId,
      VOCABULARY_DATA.filter((x) => x.id !== v.id).map((x) => x.meaningId)
    );
    return {
      key,
      id: entry.id,
      type: 'vocab',
      label: `Kosakata${v.level ? ` ${v.level}` : ''}`,
      promptTitle: 'Apa arti kosakata ini?',
      promptMain: v.kanji || v.hiragana,
      promptSub: v.kanji ? `${v.hiragana} (${v.romaji})` : v.romaji,
      audioText: v.hiragana,
      options,
      correctIndex,
      explanation: `${v.kanji || v.hiragana} (${v.hiragana}) berarti "${v.meaningId}".`,
      wrongCount: entry.wrongCount,
      streakCorrect: entry.streakCorrect,
    };
  }

  if (entry.type === 'hiragana') {
    const h = HIRAGANA_DATA.find((item) => item.char === entry.id || item.romaji === entry.id);
    if (!h) return null;
    const { options, correctIndex } = buildOptions(
      h.romaji,
      HIRAGANA_DATA.filter((x) => x.char !== h.char).map((x) => x.romaji)
    );
    return {
      key,
      id: entry.id,
      type: 'hiragana',
      label: 'Hiragana',
      promptTitle: 'Bagaimana bacaan romaji huruf ini?',
      promptMain: h.char,
      audioText: h.char,
      options,
      correctIndex,
      explanation: `Huruf hiragana ${h.char} dibaca "${h.romaji}". Contoh: ${h.exampleWord} (${h.exampleMeaningId}).`,
      wrongCount: entry.wrongCount,
      streakCorrect: entry.streakCorrect,
    };
  }

  if (entry.type === 'katakana') {
    const k = KATAKANA_DATA.find((item) => item.char === entry.id || item.romaji === entry.id);
    if (!k) return null;
    const { options, correctIndex } = buildOptions(
      k.romaji,
      KATAKANA_DATA.filter((x) => x.char !== k.char).map((x) => x.romaji)
    );
    return {
      key,
      id: entry.id,
      type: 'katakana',
      label: 'Katakana',
      promptTitle: 'Bagaimana bacaan romaji huruf ini?',
      promptMain: k.char,
      audioText: k.char,
      options,
      correctIndex,
      explanation: `Huruf katakana ${k.char} dibaca "${k.romaji}". Contoh: ${k.exampleWord} (${k.exampleMeaningId}).`,
      wrongCount: entry.wrongCount,
      streakCorrect: entry.streakCorrect,
    };
  }

  if (entry.type === 'grammar') {
    const g = GRAMMAR_DATA.find((item) => item.id === entry.id);
    if (!g) return null;
    const { options, correctIndex } = buildOptions(
      g.meaningId,
      GRAMMAR_DATA.filter((x) => x.id !== g.id).map((x) => x.meaningId)
    );
    return {
      key,
      id: entry.id,
      type: 'grammar',
      label: `Tata Bahasa ${g.level}`,
      promptTitle: 'Apa makna pola kalimat ini?',
      promptMain: g.pattern,
      promptSub: g.title,
      options,
      correctIndex,
      explanation: g.explanationId,
      wrongCount: entry.wrongCount,
      streakCorrect: entry.streakCorrect,
    };
  }

  if (entry.type === 'jlpt') {
    const q = JLPT_QUESTIONS.find((item) => item.id === entry.id);
    if (!q) return null;
    return {
      key,
      id: entry.id,
      type: 'jlpt',
      label: `JLPT ${q.level}`,
      promptTitle: 'Soal JLPT yang perlu diulang:',
      promptMain: q.prompt.replace(/<\/?u>/g, ''),
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: q.explanationId,
      wrongCount: entry.wrongCount,
      streakCorrect: entry.streakCorrect,
    };
  }

  return null;
}
