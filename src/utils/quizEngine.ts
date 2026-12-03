/**
 * Kanji Michi — Modular Quiz & Simulation Engine
 *
 * Separates all quiz generation, weighting, distractor selection, randomization,
 * and spaced-repetition tracking from UI components:
 * - Fisher-Yates shuffle (zero biased sort)
 * - Full-bank Kanji pool (600 items) with 3x weighting for favorites + unmastered backfill
 * - Dedicated Kana pools (Hiragana & Katakana) with confusable-character distractors
 * - Last 20 question IDs deduplication persisted in localStorage
 * - Per-item correct/wrong/streak stats persisted in localStorage for spaced repetition
 * - 6 randomized question types including Web Speech ja-JP audio, romaji typing,
 *   kanji Onyomi/Kunyomi readings, and Hiragana <-> Katakana pair matching.
 */

import { KanaCharacter, KanjiItem, JLPTQuestion, JLPTLevel } from '../types';
import { HIRAGANA_DATA, KATAKANA_DATA } from '../data/kanaData';
import { KANJI_DATA } from '../data/kanjiData';

export const STORAGE_KEY_RECENT_QUIZ_IDS = 'kanjimichi_recent_quiz_ids_v1';
export const STORAGE_KEY_QUIZ_ITEM_STATS = 'kanjimichi_quiz_item_stats_v1';
export const MAX_RECENT_QUESTION_IDS = 20;

export type QuizBankType = 'hiragana' | 'katakana' | 'kanji';
export type KanjiQuizScope = 'all' | 'favorites';

export type QuizQuestionType =
  | 'char-to-meaning-or-romaji'
  | 'romaji-to-char'
  | 'type-romaji'
  | 'kanji-reading'
  | 'audio-to-char'
  | 'kana-pair-match';

export interface QuizItemStat {
  correct: number;
  wrong: number;
  streak: number;
  lastUpdated: string;
}

export interface KanaPairMatchItem {
  id: string;
  hiragana: string;
  katakana: string;
  romaji: string;
}

export interface QuizQuestion {
  id: string;
  itemId: string;
  bank: QuizBankType;
  type: QuizQuestionType;
  promptTitle: string;
  promptMain: string;
  promptHint?: string;
  audioText?: string;
  options?: string[];
  correctIndex?: number;
  correctAnswer: string;
  acceptedTextAnswers?: string[];
  pairs?: KanaPairMatchItem[];
  explanation: string;
  badge?: string;
  isFavorite?: boolean;
}

export interface QuizSessionMeta {
  bank: QuizBankType;
  kanjiScope?: KanjiQuizScope;
  totalQuestions: number;
  favoritesInSession: number;
  backfilledCount: number;
  totalFavoritesAvailable: number;
}

export interface BuildQuizResult {
  questions: QuizQuestion[];
  meta: QuizSessionMeta;
}

export interface BuildQuizOptions {
  bank: QuizBankType;
  count?: number;
  level?: 'ALL' | JLPTLevel;
  kanjiScope?: KanjiQuizScope;
  favoriteIds?: string[];
  masteredIds?: string[];
  kanjiList?: KanjiItem[];
  hiraganaList?: KanaCharacter[];
  katakanaList?: KanaCharacter[];
  excludeIds?: string[];
  allowedTypes?: QuizQuestionType[];
}

/**
 * Unbiased Fisher-Yates shuffle returning a new array.
 */
export function fisherYatesShuffle<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Visually confusable Kana map used to prioritize tricky distractors.
 */
export const CONFUSABLE_KANA_MAP: Record<string, string[]> = {
  // Katakana lookalikes (explicit traps + extended similar shapes)
  シ: ['ツ', 'ソ', 'ン', 'ミ'],
  ツ: ['シ', 'ン', 'ソ', 'リ'],
  ソ: ['ン', 'ツ', 'シ', 'ノ', 'リ'],
  ン: ['ソ', 'シ', 'ツ', 'ノ', 'メ'],
  ク: ['ケ', 'タ', 'ワ', 'フ', 'ヌ'],
  ケ: ['ク', 'テ', 'イ', 'チ', 'サ'],
  ワ: ['ウ', 'フ', 'ラ', 'ク', 'ヲ'],
  ウ: ['ワ', 'ラ', 'フ', 'ヲ'],
  フ: ['ワ', 'ク', 'ラ', 'ス'],
  コ: ['ユ', 'ヨ', 'ロ', 'ヒ'],
  ユ: ['コ', 'ヨ', 'ロ', 'エ'],
  ヨ: ['コ', 'ユ', 'ロ', 'ヲ'],
  ロ: ['コ', 'ヨ', 'ユ'],
  ヌ: ['メ', 'ス', 'タ', 'ナ'],
  メ: ['ヌ', 'ナ', 'ノ', 'ン'],
  ナ: ['メ', 'チ', 'テ', 'オ'],
  ア: ['マ', 'ヤ', 'カ'],
  マ: ['ア', 'ム', 'モ', 'ヤ'],
  サ: ['セ', 'キ', 'ケ'],
  セ: ['サ', 'ヒ', 'モ'],
  ニ: ['ミ', 'エ', 'コ'],
  ミ: ['ニ', 'シ', 'ヨ'],
  ハ: ['ル', 'レ', 'ホ'],
  ネ: ['ホ', 'オ', 'チ'],
  ホ: ['ネ', 'オ', 'モ'],
  ラ: ['テ', 'ウ', 'フ', 'ワ'],
  ル: ['レ', 'ハ', 'リ'],
  レ: ['ル', 'ハ', 'ン'],
  テ: ['チ', 'ラ', 'ナ'],
  チ: ['テ', 'ナ', 'オ'],
  ス: ['ヌ', 'マ', 'フ'],

  // Hiragana lookalikes
  ぬ: ['め', 'ね', 'の', 'れ'],
  め: ['ぬ', 'の', 'あ', 'ね'],
  わ: ['れ', 'ね', 'ぬ', 'め'],
  れ: ['わ', 'ね', 'る', 'ろ'],
  ね: ['れ', 'わ', 'ぬ', 'め'],
  る: ['ろ', 'そ', 'ち', 'ら'],
  ろ: ['る', 'そ', 'う', 'ら'],
  き: ['さ', 'ち', 'ぎ', 'ざ'],
  さ: ['き', 'ち', 'ら', 'ざ'],
  は: ['ほ', 'ま', 'ば', 'ぱ'],
  ほ: ['は', 'ま', 'ぼ', 'ぽ'],
  あ: ['お', 'め', 'ぬ', 'す'],
  お: ['あ', 'む', 'な', 'す'],
  い: ['り', 'こ', 'し'],
  り: ['い', 'し', 'れ'],
  し: ['つ', 'て', 'じ', 'り'],
  つ: ['し', 'て', 'う', 'づ'],
  ち: ['ら', 'さ', 'き', 'た'],
  ら: ['ち', 'う', 'ろ', 'る'],
  た: ['な', 'に', 'だ'],
  な: ['た', 'は', 'ぬ'],
  ま: ['も', 'ほ', 'は'],
  も: ['ま', 'し', 'む'],
  へ: ['く', 'べ', 'ぺ'],
  く: ['へ', 'て', 'ぐ'],
  が: ['か', 'ざ', 'だ', 'ば'],
  ぎ: ['き', 'じ', 'び'],
  ぐ: ['く', 'ず', 'ぶ'],
  げ: ['け', 'ぜ', 'べ'],
  ご: ['こ', 'ぞ', 'ぼ'],
};

function canAccessStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export function getRecentQuestionIds(): string[] {
  if (!canAccessStorage()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_RECENT_QUIZ_IDS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveRecentQuestionIds(newIds: readonly string[]): string[] {
  const existing = getRecentQuestionIds();
  const dedupedExisting = existing.filter((id) => !newIds.includes(id));
  const merged = [...dedupedExisting, ...newIds].slice(-MAX_RECENT_QUESTION_IDS);
  if (canAccessStorage()) {
    try {
      window.localStorage.setItem(STORAGE_KEY_RECENT_QUIZ_IDS, JSON.stringify(merged));
    } catch {}
  }
  return merged;
}

export function getQuizItemStats(): Record<string, QuizItemStat> {
  if (!canAccessStorage()) return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_QUIZ_ITEM_STATS);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function recordQuizAnswer(itemId: string, isCorrect: boolean): Record<string, QuizItemStat> {
  const stats = getQuizItemStats();
  const prev = stats[itemId] || {
    correct: 0,
    wrong: 0,
    streak: 0,
    lastUpdated: new Date().toISOString(),
  };

  stats[itemId] = {
    correct: prev.correct + (isCorrect ? 1 : 0),
    wrong: prev.wrong + (isCorrect ? 0 : 1),
    streak: isCorrect ? prev.streak + 1 : 0,
    lastUpdated: new Date().toISOString(),
  };

  if (canAccessStorage()) {
    try {
      window.localStorage.setItem(STORAGE_KEY_QUIZ_ITEM_STATS, JSON.stringify(stats));
    } catch {}
  }
  return stats;
}

function normalizeRomajiInput(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/（.*?）|\(.*?\)/g, '')
    .replace(/[^a-z0-9]/g, '')
    .trim();
}

export function formatKanaDisplayRomaji(raw: string): string {
  return raw.split('(')[0].trim();
}

export function getAcceptedKanaRomaji(kana: KanaCharacter): string[] {
  const base = formatKanaDisplayRomaji(kana.romaji);
  const variants = new Set<string>([normalizeRomajiInput(base), normalizeRomajiInput(kana.romaji)]);

  // Common alternative romanizations
  const map: Record<string, string[]> = {
    shi: ['si'],
    chi: ['ti'],
    tsu: ['tu'],
    fu: ['hu'],
    ji: ['zi', 'di', 'dji'],
    zu: ['du', 'dzu'],
    wo: ['o'],
    sha: ['sya'],
    shu: ['syu'],
    sho: ['syo'],
    cha: ['tya', 'cya'],
    chu: ['tyu', 'cyu'],
    cho: ['tyo', 'cyo'],
    ja: ['jya', 'zya'],
    ju: ['jyu', 'zyu'],
    jo: ['jyo', 'zyo'],
    'wo (o)': ['wo', 'o'],
    'ji (dji)': ['ji', 'dji', 'di', 'zi'],
    'zu (dzu)': ['zu', 'dzu', 'du'],
  };

  const extra = map[kana.romaji] || map[base] || [];
  extra.forEach((v) => variants.add(normalizeRomajiInput(v)));
  return Array.from(variants).filter(Boolean);
}

const KANA_TO_ROMAJI_DIGRAPHS: Record<string, string> = {
  きゃ: 'kya', きゅ: 'kyu', きょ: 'kyo',
  しゃ: 'sha', しゅ: 'shu', しょ: 'sho',
  ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho',
  にゃ: 'nya', にゅ: 'nyu', にょ: 'nyo',
  ひゃ: 'hya', ひゅ: 'hyu', ひょ: 'hyo',
  みゃ: 'mya', みゅ: 'myu', みょ: 'myo',
  りゃ: 'rya', りゅ: 'ryu', りょ: 'ryo',
  ぎゃ: 'gya', ぎゅ: 'gyu', ぎょ: 'gyo',
  じゃ: 'ja', じゅ: 'ju', じょ: 'jo',
  びゃ: 'bya', びゅ: 'byu', びょ: 'byo',
  ぴゃ: 'pya', ぴゅ: 'pyu', ぴょ: 'pyo',
  ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo',
};

const KANA_TO_ROMAJI_SINGLE: Record<string, string> = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo',
  や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro',
  わ: 'wa', を: 'wo', ん: 'n',
  が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o',
  ゃ: 'ya', ゅ: 'yu', ょ: 'yo',
};

/**
 * Converts Katakana/Hiragana Japanese reading strings (like "にち", "はたら・く", "ニホン")
 * cleanly into romaji for Kanji typing drills.
 */
export function kanaToRomaji(rawKana: string): string {
  if (!rawKana) return '';
  // Convert katakana characters (U+30A1..U+30F6) to hiragana (U+3041..U+3096)
  const cleaned = rawKana
    .replace(/[・·•\-~〜\s()（）]/g, '')
    .replace(/[\u30a1-\u30f6]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));

  let result = '';
  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    const next = cleaned[i + 1] || '';

    // Handle sokuon (small tsu)
    if (ch === 'っ' && next) {
      const nextPair = cleaned.slice(i + 1, i + 3);
      const nextRomaji = KANA_TO_ROMAJI_DIGRAPHS[nextPair] || KANA_TO_ROMAJI_SINGLE[next] || '';
      if (nextRomaji) {
        result += nextRomaji.startsWith('ch') ? 't' : nextRomaji[0];
      }
      continue;
    }

    // Handle long vowel mark ー
    if (ch === 'ー') {
      const lastChar = result[result.length - 1];
      if (lastChar && 'aeiou'.includes(lastChar)) {
        result += lastChar;
      }
      continue;
    }

    const pair = ch + next;
    if (KANA_TO_ROMAJI_DIGRAPHS[pair]) {
      result += KANA_TO_ROMAJI_DIGRAPHS[pair];
      i += 1;
      continue;
    }

    if (KANA_TO_ROMAJI_SINGLE[ch]) {
      result += KANA_TO_ROMAJI_SINGLE[ch];
    }
  }
  return result;
}

export function cleanKanjiReading(reading: string): string {
  return reading.replace(/[・·•\-~〜\s]/g, '').trim();
}

export function getAcceptedKanjiRomajiAnswers(kanji: KanjiItem): string[] {
  const candidates = new Set<string>();
  const rawReadings: string[] = [
    ...(kanji.primaryReading ? [kanji.primaryReading] : []),
    ...kanji.kunyomi,
    ...kanji.onyomi,
    ...(kanji.cleanKunyomi ? [kanji.cleanKunyomi] : []),
    ...(kanji.cleanOnyomi ? [kanji.cleanOnyomi] : []),
  ];

  for (const r of rawReadings) {
    // Include full stem + okurigana reading and also dot-split stem
    const romFull = kanaToRomaji(r);
    if (romFull) candidates.add(romFull);

    // If kunyomi has okurigana dot like "た・べる", also accept stem+okurigana ("taberu") and root ("ta") only if >= 2 chars
    if (r.includes('・')) {
      const beforeDot = kanaToRomaji(r.split('・')[0]);
      if (beforeDot.length >= 2) candidates.add(beforeDot);
    }
  }

  // Expand common romanization variations (ou/oo/o, si/shi, ti/chi, tu/tsu, hu/fu)
  for (const base of Array.from(candidates)) {
    if (base.includes('ou')) {
      candidates.add(base.replace(/ou/g, 'oo'));
      candidates.add(base.replace(/ou/g, 'o'));
    }
    if (base.includes('uu')) {
      candidates.add(base.replace(/uu/g, 'u'));
    }
    if (base.includes('shi')) candidates.add(base.replace(/shi/g, 'si'));
    if (base.includes('chi')) candidates.add(base.replace(/chi/g, 'ti'));
    if (base.includes('tsu')) candidates.add(base.replace(/tsu/g, 'tu'));
    if (base.includes('fu')) candidates.add(base.replace(/fu/g, 'hu'));
  }

  return Array.from(candidates).filter(Boolean);
}

/**
 * Checks whether a user-typed romaji string matches any accepted answer.
 */
export function isTypedRomajiCorrect(input: string, accepted: readonly string[]): boolean {
  const normalized = normalizeRomajiInput(input);
  if (!normalized) return false;
  return accepted.some((ans) => normalizeRomajiInput(ans) === normalized);
}

/**
 * Selects unique wrong distractors from the ENTIRE bank (never restricted to favorites).
 * When confusableCandidates are provided (e.g. シ/ツ, ソ/ン, ぬ/め, わ/れ), prioritizes them first.
 */
export function pickDistractors<T>(params: {
  correctValue: string;
  fullBank: readonly T[];
  extractValue: (item: T) => string;
  count?: number;
  confusableValues?: readonly string[];
  normalize?: (val: string) => string;
}): string[] {
  const {
    correctValue,
    fullBank,
    extractValue,
    count = 3,
    confusableValues = [],
    normalize = (v: string) => v.trim().toLowerCase(),
  } = params;

  const distractors: string[] = [];
  const usedKeys = new Set<string>([normalize(correctValue)]);

  // 1. Prioritize confusable lookalike characters from the bank
  if (confusableValues.length > 0) {
    const bankByValue = new Map<string, string>();
    for (const item of fullBank) {
      const val = extractValue(item).trim();
      if (val) bankByValue.set(val, val);
    }

    const shuffledConfusables = fisherYatesShuffle(confusableValues);
    for (const conf of shuffledConfusables) {
      if (distractors.length >= count) break;
      const bankMatch = bankByValue.get(conf);
      if (!bankMatch) continue;
      const key = normalize(bankMatch);
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        distractors.push(bankMatch);
      }
    }
  }

  // 2. Fill remaining slots from shuffled full bank (strictly deduplicated)
  if (distractors.length < count) {
    const shuffledBank = fisherYatesShuffle(fullBank);
    for (const item of shuffledBank) {
      if (distractors.length >= count) break;
      const val = extractValue(item).trim();
      if (!val) continue;
      const key = normalize(val);
      if (!usedKeys.has(key)) {
        usedKeys.add(key);
        distractors.push(val);
      }
    }
  }

  return distractors;
}

/**
 * Weighted random sampling without replacement.
 */
function weightedSampleWithoutReplacement<T>(
  items: readonly T[],
  count: number,
  getWeight: (item: T) => number
): T[] {
  if (count <= 0 || items.length === 0) return [];
  const pool = [...items];
  const selected: T[] = [];

  while (selected.length < count && pool.length > 0) {
    let totalWeight = 0;
    const weights = pool.map((item) => {
      const w = Math.max(0.01, getWeight(item));
      totalWeight += w;
      return w;
    });

    if (totalWeight <= 0) {
      const rest = fisherYatesShuffle(pool).slice(0, count - selected.length);
      selected.push(...rest);
      break;
    }

    let r = Math.random() * totalWeight;
    let chosenIdx = pool.length - 1;
    for (let i = 0; i < pool.length; i++) {
      r -= weights[i];
      if (r <= 0) {
        chosenIdx = i;
        break;
      }
    }

    selected.push(pool[chosenIdx]);
    pool.splice(chosenIdx, 1);
  }

  return selected;
}

function getSrsWeightMultiplier(itemId: string, stats: Record<string, QuizItemStat>): number {
  const stat = stats[itemId];
  if (!stat) return 1.0;
  const wrongBoost = stat.wrong * 1.6;
  const streakCooldown = Math.min(0.65, stat.streak * 0.15);
  return Math.max(0.35, 1.0 + wrongBoost - streakCooldown);
}

/**
 * Generates shuffled Hiragana <-> Katakana (or Hiragana <-> Romaji) pairs
 * strictly deduplicated and randomized with Fisher-Yates.
 */
export function buildKanaMatchingPairs(params?: {
  count?: number;
  hiraganaList?: readonly KanaCharacter[];
  katakanaList?: readonly KanaCharacter[];
  excludeChars?: readonly string[];
}): {
  pairs: KanaPairMatchItem[];
  rightColumnKatakana: string[];
  rightColumnRomaji: string[];
} {
  const count = params?.count ?? 4;
  const hiraBank = params?.hiraganaList ?? HIRAGANA_DATA;
  const kataBank = params?.katakanaList ?? KATAKANA_DATA;
  const excludeSet = new Set(params?.excludeChars || []);

  const kataCharSet = new Set(kataBank.map((k) => k.char));

  // Pair Hiragana characters with their exact +0x60 Katakana counterparts present in kataBank
  const validPairs: KanaPairMatchItem[] = [];
  const usedRomaji = new Set<string>();

  for (const h of hiraBank) {
    if (h.char.length !== 1 || excludeSet.has(h.char)) continue;
    const kataChar = String.fromCharCode(h.char.charCodeAt(0) + 0x60);
    if (!kataCharSet.has(kataChar)) continue;
    const cleanRom = formatKanaDisplayRomaji(h.romaji);
    if (!cleanRom || usedRomaji.has(cleanRom)) continue;
    usedRomaji.add(cleanRom);
    validPairs.push({
      id: `pair-${h.char}`,
      hiragana: h.char,
      katakana: kataChar,
      romaji: cleanRom,
    });
  }

  const chosen = fisherYatesShuffle(validPairs).slice(0, Math.min(count, validPairs.length));

  // Guarantee right columns are genuinely shuffled using Fisher-Yates
  const rightColumnKatakana = fisherYatesShuffle(chosen.map((p) => p.katakana));
  const rightColumnRomaji = fisherYatesShuffle(chosen.map((p) => p.romaji));

  return {
    pairs: chosen,
    rightColumnKatakana,
    rightColumnRomaji,
  };
}

function buildKanaQuizQuestion(params: {
  kana: KanaCharacter;
  bank: 'hiragana' | 'katakana';
  type: QuizQuestionType;
  fullBank: readonly KanaCharacter[];
  hiraganaList: readonly KanaCharacter[];
  katakanaList: readonly KanaCharacter[];
}): QuizQuestion {
  const { kana, bank, type, fullBank, hiraganaList, katakanaList } = params;
  const displayRomaji = formatKanaDisplayRomaji(kana.romaji);
  const confusables = CONFUSABLE_KANA_MAP[kana.char] || [];
  const scriptName = bank === 'hiragana' ? 'Hiragana' : 'Katakana';
  const itemId = `${bank}:${kana.char}`;

  if (type === 'kana-pair-match') {
    const { pairs } = buildKanaMatchingPairs({
      count: 4,
      hiraganaList,
      katakanaList,
    });
    return {
      id: `${itemId}:pair:${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      itemId,
      bank,
      type: 'kana-pair-match',
      promptTitle: 'Cocokkan Pasangan Hiragana ↔ Katakana',
      promptMain: 'Pasangkan huruf Hiragana dan Katakana yang berbunyi sama:',
      pairs,
      correctAnswer: pairs.map((p) => `${p.hiragana}=${p.katakana}`).join(', '),
      explanation: `Pasangan bunyi sama: ${pairs.map((p) => `${p.hiragana} ↔ ${p.katakana} (${p.romaji})`).join(', ')}.`,
      badge: 'Pasangan Kana',
    };
  }

  if (type === 'type-romaji') {
    const accepted = getAcceptedKanaRomaji(kana);
    return {
      id: `${itemId}:type`,
      itemId,
      bank,
      type: 'type-romaji',
      promptTitle: `Ketik Romaji dari Huruf ${scriptName} Ini`,
      promptMain: kana.char,
      promptHint: `Contoh kata: ${kana.exampleWord} (${kana.exampleMeaningId})`,
      audioText: kana.audioText || kana.char,
      correctAnswer: displayRomaji,
      acceptedTextAnswers: accepted,
      explanation: `Huruf ${scriptName} 「${kana.char}」 dibaca "${kana.romaji}" (contoh: ${kana.exampleWord} = ${kana.exampleMeaningId}).`,
      badge: 'Ketik Romaji',
    };
  }

  if (type === 'romaji-to-char') {
    const wrongChars = pickDistractors({
      correctValue: kana.char,
      fullBank,
      extractValue: (item) => item.char,
      confusableValues: confusables,
      count: 3,
    });
    const options = fisherYatesShuffle([kana.char, ...wrongChars]);
    return {
      id: `${itemId}:rom2char`,
      itemId,
      bank,
      type: 'romaji-to-char',
      promptTitle: `Pilih Huruf ${scriptName} untuk Bunyi Berikut`,
      promptMain: displayRomaji,
      promptHint: kana.commonMistake || `Contoh kata: ${kana.exampleReading} (${kana.exampleMeaningId})`,
      audioText: kana.audioText || kana.char,
      options,
      correctIndex: options.indexOf(kana.char),
      correctAnswer: kana.char,
      explanation: `Bunyi "${kana.romaji}" ditulis dengan ${scriptName} 「${kana.char}」.`,
      badge: 'Bunyi → Huruf',
    };
  }

  if (type === 'audio-to-char') {
    const nonHomophoneBank = fullBank.filter(
      (item) =>
        item.char === kana.char ||
        formatKanaDisplayRomaji(item.romaji) !== displayRomaji
    );
    const wrongChars = pickDistractors({
      correctValue: kana.char,
      fullBank: nonHomophoneBank.length >= 4 ? nonHomophoneBank : fullBank,
      extractValue: (item) => item.char,
      confusableValues: confusables,
      count: 3,
    });
    const options = fisherYatesShuffle([kana.char, ...wrongChars]);
    return {
      id: `${itemId}:audio`,
      itemId,
      bank,
      type: 'audio-to-char',
      promptTitle: `Dengarkan Audio (${scriptName}) lalu Pilih Hurufnya`,
      promptMain: 'Klik tombol audio untuk mendengar pelafalan (ja-JP)',
      audioText: kana.audioText || kana.char,
      options,
      correctIndex: options.indexOf(kana.char),
      correctAnswer: kana.char,
      explanation: `Audio melafalkan "${kana.romaji}", yaitu huruf ${scriptName} 「${kana.char}」.`,
      badge: 'Audio ja-JP',
    };
  }

  // Default: char-to-meaning-or-romaji
  // Prefer confusable characters' romajis first as clever wrong options
  const confusableRomajis = confusables
    .map((ch) => fullBank.find((k) => k.char === ch))
    .filter((k): k is KanaCharacter => Boolean(k))
    .map((k) => formatKanaDisplayRomaji(k.romaji));

  const wrongRomajis = pickDistractors({
    correctValue: displayRomaji,
    fullBank,
    extractValue: (item) => formatKanaDisplayRomaji(item.romaji),
    confusableValues: confusableRomajis,
    count: 3,
  });
  const options = fisherYatesShuffle([displayRomaji, ...wrongRomajis]);

  return {
    id: `${itemId}:char2rom`,
    itemId,
    bank,
    type: 'char-to-meaning-or-romaji',
    promptTitle: `Pilihlah Romaji yang Sesuai (${scriptName})`,
    promptMain: kana.char,
    promptHint: kana.commonMistake,
    audioText: kana.audioText || kana.char,
    options,
    correctIndex: options.indexOf(displayRomaji),
    correctAnswer: displayRomaji,
    explanation: `Huruf 「${kana.char}」 dibaca "${kana.romaji}". Contoh: ${kana.exampleWord} (${kana.exampleReading}) = ${kana.exampleMeaningId}.`,
    badge: 'Huruf → Romaji',
  };
}

function buildKanjiQuizQuestion(params: {
  kanji: KanjiItem;
  type: QuizQuestionType;
  fullBank: readonly KanjiItem[];
  isFavorite: boolean;
}): QuizQuestion {
  const { kanji, type, fullBank, isFavorite } = params;
  const itemId = kanji.id;
  const spokenText =
    cleanKanjiReading(kanji.primaryReading || '') ||
    cleanKanjiReading(kanji.cleanKunyomi || kanji.kunyomi[0] || '') ||
    cleanKanjiReading(kanji.cleanOnyomi || kanji.onyomi[0] || '') ||
    kanji.kanji;

  // Determine if kanji-reading is viable; fallback cleanly if no valid reading
  let resolvedType = type;
  if (resolvedType === 'kanji-reading' && kanji.onyomi.length === 0 && kanji.kunyomi.length === 0) {
    resolvedType = 'char-to-meaning-or-romaji';
  }
  if (resolvedType === 'type-romaji' && getAcceptedKanjiRomajiAnswers(kanji).length === 0) {
    resolvedType = 'char-to-meaning-or-romaji';
  }

  if (resolvedType === 'kanji-reading') {
    const hasOn = kanji.onyomi.length > 0;
    const hasKun = kanji.kunyomi.length > 0;
    const askOn = hasOn && hasKun ? Math.random() < 0.5 : hasOn;
    const readingLabel = askOn ? "On'yomi" : "Kun'yomi";
    const correctReading = askOn ? kanji.onyomi[0] : kanji.kunyomi[0];
    const cleanCorrect = cleanKanjiReading(correctReading);

    const sameLevelOrAll = fullBank.filter((k) => k.id !== kanji.id);
    const wrongReadings = pickDistractors({
      correctValue: correctReading,
      fullBank: sameLevelOrAll,
      extractValue: (item) => {
        const list = askOn ? item.onyomi : item.kunyomi;
        return list.length > 0 ? list[0] : '';
      },
      normalize: (v) => cleanKanjiReading(v).toLowerCase(),
      count: 3,
    });
    const options = fisherYatesShuffle([correctReading, ...wrongReadings]);

    return {
      id: `${itemId}:reading:${askOn ? 'on' : 'kun'}`,
      itemId,
      bank: 'kanji',
      type: 'kanji-reading',
      promptTitle: `Pilih Bacaan ${readingLabel} Kanji Berikut (${kanji.level})`,
      promptMain: kanji.kanji,
      promptHint: `Arti: ${kanji.meaningId}`,
      audioText: cleanCorrect || spokenText,
      options,
      correctIndex: options.indexOf(correctReading),
      correctAnswer: correctReading,
      explanation: `Kanji 「${kanji.kanji}」 (${kanji.meaningId}) memiliki bacaan ${readingLabel}: ${correctReading}.`,
      badge: readingLabel,
      isFavorite,
    };
  }

  if (resolvedType === 'type-romaji') {
    const accepted = getAcceptedKanjiRomajiAnswers(kanji);
    const primaryRomaji = kanaToRomaji(
      kanji.primaryReading || kanji.kunyomi[0] || kanji.onyomi[0] || ''
    );
    const allReadingsHint = [
      kanji.kunyomi.length ? `Kun: ${kanji.kunyomi.join(', ')}` : '',
      kanji.onyomi.length ? `On: ${kanji.onyomi.join(', ')}` : '',
    ]
      .filter(Boolean)
      .join(' · ');

    return {
      id: `${itemId}:type`,
      itemId,
      bank: 'kanji',
      type: 'type-romaji',
      promptTitle: `Ketik Romaji Bacaan Kanji Ini (${kanji.level})`,
      promptMain: kanji.kanji,
      promptHint: `Arti: ${kanji.meaningId} (bisa pakai Kun'yomi atau On'yomi)`,
      audioText: spokenText,
      correctAnswer: primaryRomaji || accepted[0],
      acceptedTextAnswers: accepted,
      explanation: `Kanji 「${kanji.kanji}」 (${kanji.meaningId}) dibaca "${primaryRomaji || accepted[0]}" (${allReadingsHint}).`,
      badge: 'Ketik Romaji',
      isFavorite,
    };
  }

  if (resolvedType === 'romaji-to-char') {
    const wrongKanjis = pickDistractors({
      correctValue: kanji.kanji,
      fullBank,
      extractValue: (item) => item.kanji,
      count: 3,
    });
    const options = fisherYatesShuffle([kanji.kanji, ...wrongKanjis]);
    const readingText = kanji.primaryReading || cleanKanjiReading(kanji.kunyomi[0] || kanji.onyomi[0] || '');

    return {
      id: `${itemId}:rom2char`,
      itemId,
      bank: 'kanji',
      type: 'romaji-to-char',
      promptTitle: `Pilih Kanji yang Tepat (${kanji.level})`,
      promptMain: kanji.meaningId,
      promptHint: readingText ? `Bacaan: ${readingText} (${kanaToRomaji(readingText)})` : undefined,
      audioText: spokenText,
      options,
      correctIndex: options.indexOf(kanji.kanji),
      correctAnswer: kanji.kanji,
      explanation: `"${kanji.meaningId}" (${readingText || '-'}) ditulis dengan kanji 「${kanji.kanji}」.`,
      badge: 'Arti → Kanji',
      isFavorite,
    };
  }

  if (resolvedType === 'audio-to-char') {
    // Prefer kanjis with distinct spoken readings as distractors so audio question isn't ambiguous
    const distinctBank = fullBank.filter(
      (k) =>
        k.id === kanji.id ||
        (cleanKanjiReading(k.primaryReading || k.kunyomi[0] || k.onyomi[0] || '') !== spokenText &&
          k.meaningId !== kanji.meaningId)
    );
    const wrongKanjis = pickDistractors({
      correctValue: kanji.kanji,
      fullBank: distinctBank.length >= 4 ? distinctBank : fullBank,
      extractValue: (item) => item.kanji,
      count: 3,
    });
    const options = fisherYatesShuffle([kanji.kanji, ...wrongKanjis]);

    return {
      id: `${itemId}:audio`,
      itemId,
      bank: 'kanji',
      type: 'audio-to-char',
      promptTitle: `Dengarkan Audio Pelafalan lalu Pilih Kanji (${kanji.level})`,
      promptMain: 'Klik tombol audio untuk mendengar pelafalan (ja-JP)',
      promptHint: `Petunjuk arti: ${kanji.meaningId}`,
      audioText: spokenText,
      options,
      correctIndex: options.indexOf(kanji.kanji),
      correctAnswer: kanji.kanji,
      explanation: `Audio melafalkan "${spokenText}" (${kanaToRomaji(spokenText)}), yaitu kanji 「${kanji.kanji}」 yang berarti "${kanji.meaningId}".`,
      badge: 'Audio ja-JP',
      isFavorite,
    };
  }

  // Default: char-to-meaning-or-romaji (Kanji -> Indonesian meaning)
  const wrongMeanings = pickDistractors({
    correctValue: kanji.meaningId,
    fullBank,
    extractValue: (item) => item.meaningId,
    count: 3,
  });
  const options = fisherYatesShuffle([kanji.meaningId, ...wrongMeanings]);

  return {
    id: `${itemId}:meaning`,
    itemId,
    bank: 'kanji',
    type: 'char-to-meaning-or-romaji',
    promptTitle: `Pilih Arti Kanji yang Tepat (${kanji.level})`,
    promptMain: kanji.kanji,
    promptHint: `On: ${kanji.onyomi.join(', ') || '-'} · Kun: ${kanji.kunyomi.join(', ') || '-'}`,
    audioText: spokenText,
    options,
    correctIndex: options.indexOf(kanji.meaningId),
    correctAnswer: kanji.meaningId,
    explanation: `Kanji 「${kanji.kanji}」 berarti "${kanji.meaningId}". Contoh: ${kanji.examples[0]?.word || kanji.kanji} (${kanji.examples[0]?.meaningId || kanji.meaningId}).`,
    badge: 'Kanji → Arti',
    isFavorite,
  };
}

/**
 * Main Quiz Builder:
 * - Supports 'hiragana', 'katakana', and 'kanji' banks.
 * - Kanji bank uses ALL 600 kanji by default, weighting favorites 3x.
 * - In 'favorites' scope, if favorites < count, backfills with unmastered kanji first,
 *   then remaining kanji so a complete non-repetitive session is always generated.
 * - Deduplicates against the last 20 stored question IDs in localStorage.
 * - Assigns randomized question types across the session and saves used IDs.
 */
export function buildQuiz(options: BuildQuizOptions): BuildQuizResult {
  const {
    bank,
    count = 8,
    level = 'ALL',
    kanjiScope = 'all',
    favoriteIds = [],
    masteredIds = [],
    kanjiList = KANJI_DATA,
    hiraganaList = HIRAGANA_DATA,
    katakanaList = KATAKANA_DATA,
    excludeIds = [],
    allowedTypes,
  } = options;

  const stats = getQuizItemStats();
  const recentIds = new Set([...getRecentQuestionIds(), ...excludeIds]);
  const favoriteSet = new Set(favoriteIds);
  const masteredSet = new Set(masteredIds);

  if (bank === 'kanji') {
    const levelBank =
      level === 'ALL' ? kanjiList : kanjiList.filter((k) => k.level === level);
    const fullBank = levelBank.length >= 4 ? levelBank : kanjiList;
    const sessionCount = Math.min(count, fullBank.length);

    let chosenItems: KanjiItem[] = [];
    let backfilledCount = 0;

    if (kanjiScope === 'favorites') {
      const favPool = fullBank.filter((k) => favoriteSet.has(k.id));
      const unseenFavs = favPool.filter((k) => !recentIds.has(k.id));
      const seenFavs = favPool.filter((k) => recentIds.has(k.id));

      // Take unseen favorites first, then seen favorites
      const pickedUnseenFavs = weightedSampleWithoutReplacement(
        unseenFavs,
        Math.min(sessionCount, unseenFavs.length),
        (k) => 3 * getSrsWeightMultiplier(k.id, stats)
      );
      chosenItems.push(...pickedUnseenFavs);

      if (chosenItems.length < sessionCount && seenFavs.length > 0) {
        const pickedSeenFavs = weightedSampleWithoutReplacement(
          seenFavs,
          Math.min(sessionCount - chosenItems.length, seenFavs.length),
          (k) => 3 * getSrsWeightMultiplier(k.id, stats)
        );
        chosenItems.push(...pickedSeenFavs);
      }

      // Backfill with unmastered kanji if favorites < sessionCount
      if (chosenItems.length < sessionCount) {
        const chosenIdSet = new Set(chosenItems.map((k) => k.id));
        const unmasteredCandidates = fullBank.filter(
          (k) => !chosenIdSet.has(k.id) && !masteredSet.has(k.id)
        );
        const unseenUnmastered = unmasteredCandidates.filter((k) => !recentIds.has(k.id));
        const seenUnmastered = unmasteredCandidates.filter((k) => recentIds.has(k.id));

        const need1 = sessionCount - chosenItems.length;
        const fill1 = weightedSampleWithoutReplacement(
          unseenUnmastered.length >= need1 ? unseenUnmastered : [...unseenUnmastered, ...seenUnmastered],
          need1,
          (k) => getSrsWeightMultiplier(k.id, stats)
        );
        backfilledCount += fill1.length;
        chosenItems.push(...fill1);
      }

      // Final fallback backfill if still short (e.g. almost all kanji mastered)
      if (chosenItems.length < sessionCount) {
        const chosenIdSet = new Set(chosenItems.map((k) => k.id));
        const remaining = fullBank.filter((k) => !chosenIdSet.has(k.id));
        const need2 = sessionCount - chosenItems.length;
        const fill2 = weightedSampleWithoutReplacement(
          remaining,
          need2,
          (k) => getSrsWeightMultiplier(k.id, stats)
        );
        backfilledCount += fill2.length;
        chosenItems.push(...fill2);
      }
    } else {
      // 'all' mode: ALL kanji in bank, favorites get 3x weight, avoid last 20 recent IDs
      const unseen = fullBank.filter((k) => !recentIds.has(k.id));
      const seen = fullBank.filter((k) => recentIds.has(k.id));

      const kanjiWeight = (k: KanjiItem) =>
        (favoriteSet.has(k.id) ? 3 : 1) * getSrsWeightMultiplier(k.id, stats);

      const fromUnseen = weightedSampleWithoutReplacement(
        unseen,
        Math.min(sessionCount, unseen.length),
        kanjiWeight
      );
      chosenItems.push(...fromUnseen);

      if (chosenItems.length < sessionCount) {
        const chosenIdSet = new Set(chosenItems.map((k) => k.id));
        const fallbackSeen = seen.filter((k) => !chosenIdSet.has(k.id));
        const fromSeen = weightedSampleWithoutReplacement(
          fallbackSeen,
          sessionCount - chosenItems.length,
          kanjiWeight
        );
        chosenItems.push(...fromSeen);
      }
    }

    chosenItems = fisherYatesShuffle(chosenItems);

    const kanjiQuestionTypes: QuizQuestionType[] = allowedTypes?.length
      ? allowedTypes
      : [
          'char-to-meaning-or-romaji',
          'kanji-reading',
          'romaji-to-char',
          'audio-to-char',
          'type-romaji',
        ];

    // Ensure rich mix of question types across the session, shuffled via Fisher-Yates
    const assignedTypes: QuizQuestionType[] = [];
    while (assignedTypes.length < chosenItems.length) {
      assignedTypes.push(...fisherYatesShuffle(kanjiQuestionTypes));
    }

    const questions = chosenItems.map((kanji, idx) =>
      buildKanjiQuizQuestion({
        kanji,
        type: assignedTypes[idx],
        fullBank: KANJI_DATA, // Distractors always drawn from full 600-kanji bank
        isFavorite: favoriteSet.has(kanji.id),
      })
    );

    // Save selected item IDs into last-20 history
    saveRecentQuestionIds(chosenItems.map((k) => k.id));

    const favoritesInSession = chosenItems.filter((k) => favoriteSet.has(k.id)).length;
    const totalFavoritesAvailable = fullBank.filter((k) => favoriteSet.has(k.id)).length;

    return {
      questions,
      meta: {
        bank: 'kanji',
        kanjiScope,
        totalQuestions: questions.length,
        favoritesInSession,
        backfilledCount,
        totalFavoritesAvailable,
      },
    };
  }

  // Hiragana or Katakana bank (strictly from its own character set, NEVER favorites)
  const kanaBank = bank === 'hiragana' ? hiraganaList : katakanaList;
  const sessionCount = Math.min(count, kanaBank.length);
  const getKanaId = (k: KanaCharacter) => `${bank}:${k.char}`;

  const unseenKana = kanaBank.filter((k) => !recentIds.has(getKanaId(k)));
  const seenKana = kanaBank.filter((k) => recentIds.has(getKanaId(k)));

  const kanaWeight = (k: KanaCharacter) => getSrsWeightMultiplier(getKanaId(k), stats);

  let chosenKana = weightedSampleWithoutReplacement(
    unseenKana,
    Math.min(sessionCount, unseenKana.length),
    kanaWeight
  );

  if (chosenKana.length < sessionCount) {
    const chosenCharSet = new Set(chosenKana.map((k) => k.char));
    const remainingSeen = seenKana.filter((k) => !chosenCharSet.has(k.char));
    chosenKana.push(
      ...weightedSampleWithoutReplacement(
        remainingSeen,
        sessionCount - chosenKana.length,
        kanaWeight
      )
    );
  }

  chosenKana = fisherYatesShuffle(chosenKana);

  const kanaQuestionTypes: QuizQuestionType[] = allowedTypes?.length
    ? allowedTypes
    : [
        'char-to-meaning-or-romaji',
        'romaji-to-char',
        'type-romaji',
        'audio-to-char',
        'kana-pair-match',
      ];

  // Guarantee variety: pick 1 kana-pair-match if >= 4 questions (or multiple in longer rounds) + varied MC/audio/typing
  const assignedTypes: QuizQuestionType[] = [];
  while (assignedTypes.length < chosenKana.length) {
    assignedTypes.push(...fisherYatesShuffle(kanaQuestionTypes));
  }

  const questions = chosenKana.map((kana, idx) =>
    buildKanaQuizQuestion({
      kana,
      bank,
      type: assignedTypes[idx],
      fullBank: kanaBank,
      hiraganaList,
      katakanaList,
    })
  );

  saveRecentQuestionIds(chosenKana.map(getKanaId));

  return {
    questions,
    meta: {
      bank,
      totalQuestions: questions.length,
      favoritesInSession: 0,
      backfilledCount: 0,
      totalFavoritesAvailable: 0,
    },
  };
}

/**
 * Shuffles JLPT mock exam questions (avoiding last 20 IDs first)
 * and shuffles every question's answer options using Fisher-Yates so
 * the correct option position is never fixed.
 * For 'kanji' or 'ALL', also enriches the pool with fresh Kanji questions
 * built from the entire 600-kanji bank (3x favorite weight + unmastered backfill).
 */
export function buildJlptSimulationQuestions(params: {
  baseQuestions: readonly JLPTQuestion[];
  level: JLPTLevel;
  category: 'ALL' | 'vocabulary' | 'kanji' | 'grammar' | 'reading' | 'listening';
  kanjiScope?: KanjiQuizScope;
  favoriteKanjiIds?: string[];
  masteredKanjiIds?: string[];
  kanjiList?: readonly KanjiItem[];
  dynamicKanjiCount?: number;
}): {
  questions: JLPTQuestion[];
  kanjiMeta?: QuizSessionMeta;
} {
  const {
    baseQuestions,
    level,
    category,
    kanjiScope = 'all',
    favoriteKanjiIds = [],
    masteredKanjiIds = [],
    kanjiList = KANJI_DATA,
    dynamicKanjiCount,
  } = params;

  const recentIds = new Set(getRecentQuestionIds());
  const stats = getQuizItemStats();

  // Filter static JLPT questions matching level & category
  const filteredStatic = baseQuestions.filter((q) => {
    if (q.level !== level) return false;
    if (category !== 'ALL' && q.category !== category) return false;
    return true;
  });

  // Shuffle options for each static JLPT question via Fisher-Yates
  const randomizedStatic: JLPTQuestion[] = filteredStatic.map((q) => {
    const indexed = q.options.map((opt, idx) => ({
      opt,
      isCorrect: idx === q.correctIndex,
    }));
    const shuffled = fisherYatesShuffle(indexed);
    return {
      ...q,
      options: shuffled.map((item) => item.opt),
      correctIndex: shuffled.findIndex((item) => item.isCorrect),
    };
  });

  let dynamicKanjiJlptQuestions: JLPTQuestion[] = [];
  let kanjiMeta: QuizSessionMeta | undefined;

  if (category === 'kanji' || category === 'ALL') {
    const targetKanjiCount = dynamicKanjiCount ?? (category === 'kanji' ? 7 : 4);
    const quizResult = buildQuiz({
      bank: 'kanji',
      count: targetKanjiCount,
      level,
      kanjiScope,
      favoriteIds: favoriteKanjiIds,
      masteredIds: masteredKanjiIds,
      kanjiList: [...kanjiList],
      // JLPT mock exam uses multiple-choice formats compatible with its exam UI
      allowedTypes: ['char-to-meaning-or-romaji', 'romaji-to-char', 'kanji-reading'],
    });

    kanjiMeta = quizResult.meta;
    dynamicKanjiJlptQuestions = quizResult.questions
      .filter((q) => Array.isArray(q.options) && q.options.length > 0 && q.correctIndex !== undefined)
      .map((q) => ({
        id: `jlpt-dyn-${q.id}`,
        level,
        category: 'kanji' as const,
        prompt: `${q.promptTitle}\n「${q.promptMain}」${q.promptHint ? `\n(${q.promptHint})` : ''}`,
        options: q.options!,
        correctIndex: q.correctIndex!,
        explanationId: q.explanation,
      }));
  }

  // Prioritize unseen static questions first, weighted by SRS
  const unseenStatic = randomizedStatic.filter((q) => !recentIds.has(q.id));
  const seenStatic = randomizedStatic.filter((q) => recentIds.has(q.id));
  const orderedStatic = [
    ...weightedSampleWithoutReplacement(
      unseenStatic,
      unseenStatic.length,
      (q) => getSrsWeightMultiplier(q.id, stats)
    ),
    ...weightedSampleWithoutReplacement(
      seenStatic,
      seenStatic.length,
      (q) => getSrsWeightMultiplier(q.id, stats)
    ),
  ];

  saveRecentQuestionIds(orderedStatic.map((q) => q.id));

  const combined = fisherYatesShuffle([...orderedStatic, ...dynamicKanjiJlptQuestions]);
  return {
    questions: combined,
    kanjiMeta,
  };
}
