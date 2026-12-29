/**
 * Automatic Japanese Dictionary Matcher for Dialogues (Situasi Nyata & Choukai).
 * Builds an index from existing VOCABULARY_DATA and KANJI_DATA sorted strictly
 * from longest surface string to shortest so compound words are never split
 * into single characters.
 */

import { VOCABULARY_DATA } from '../data/vocabularyData';
import { KANJI_DATA } from '../data/kanjiData';

export interface DictEntry {
  id: string;
  type: 'vocab' | 'kanji';
  surface: string;
  readingKana: string;
  romaji: string;
  meaningId: string;
  level?: string;
  exampleSentence?: string;
}

export interface DictToken {
  text: string;
  matched: boolean;
  entry?: DictEntry;
}

const HAS_KANJI_REGEX = /[\u4e00-\u9faf\u3400-\u4dbf]/;

let cachedKeys: string[] | null = null;
let cachedMap: Map<string, DictEntry> | null = null;
let cachedMaxLen = 1;

function ensureIndex(): { keys: string[]; map: Map<string, DictEntry>; maxLen: number } {
  if (cachedKeys && cachedMap) {
    return { keys: cachedKeys, map: cachedMap, maxLen: cachedMaxLen };
  }

  const map = new Map<string, DictEntry>();

  // 1) Index vocabulary entries first (higher priority than single kanji)
  for (const v of VOCABULARY_DATA) {
    const cleanKanji = v.kanji?.trim();
    const cleanHira = v.hiragana?.trim();

    if (cleanKanji) {
      // Strip parenthetical annotations if any
      const primary = cleanKanji.split(/[（(]/)[0].trim();
      if (primary && !map.has(primary)) {
        map.set(primary, {
          id: v.id,
          type: 'vocab',
          surface: primary,
          readingKana: v.hiragana,
          romaji: v.romaji,
          meaningId: v.meaningId,
          level: v.level,
          exampleSentence: v.sentence
            ? `${v.sentence.japanese} — ${v.sentence.indonesian}`
            : undefined,
        });
      }
    }

    // Index hiragana surface only if length >= 2 (avoid single-char particles noise)
    if (cleanHira && cleanHira.length >= 2 && !map.has(cleanHira)) {
      map.set(cleanHira, {
        id: v.id,
        type: 'vocab',
        surface: cleanKanji || cleanHira,
        readingKana: cleanHira,
        romaji: v.romaji,
        meaningId: v.meaningId,
        level: v.level,
        exampleSentence: v.sentence
          ? `${v.sentence.japanese} — ${v.sentence.indonesian}`
          : undefined,
      });
    }
  }

  // 2) Index single Kanji entries as fallback for unmatched kanji characters
  for (const k of KANJI_DATA) {
    const char = k.kanji?.trim();
    if (!char || map.has(char)) continue;
    const reading =
      k.primaryReading ||
      [...k.kunyomi, ...k.onyomi].slice(0, 2).join(' · ') ||
      '-';
    map.set(char, {
      id: k.id,
      type: 'kanji',
      surface: char,
      readingKana: reading,
      romaji: [...k.onyomi, ...k.kunyomi].slice(0, 2).join(' / '),
      meaningId: k.meaningId,
      level: k.level,
      exampleSentence: k.examples?.[0]
        ? `${k.examples[0].word} (${k.examples[0].reading}) — ${k.examples[0].meaningId}`
        : undefined,
    });
  }

  // Sort strictly longest to shortest so compound words match before single chars
  const keys = Array.from(map.keys()).sort((a, b) => b.length - a.length);
  let maxLen = 1;
  for (const key of keys) {
    if (key.length > maxLen) maxLen = key.length;
  }

  cachedKeys = keys;
  cachedMap = map;
  cachedMaxLen = maxLen;
  return { keys, map, maxLen };
}

/**
 * Greedy longest-match tokenizer for Japanese dialogue sentences.
 * Plain text spans are preserved verbatim; matched words are tagged with DictEntry.
 */
export function tokenizeJapaneseText(text: string): DictToken[] {
  if (!text) return [];
  const { map, maxLen } = ensureIndex();
  const tokens: DictToken[] = [];
  let plainBuffer = '';
  let i = 0;

  while (i < text.length) {
    let matchedEntry: DictEntry | undefined;
    let matchedLen = 0;
    const limit = Math.min(maxLen, text.length - i);

    for (let len = limit; len >= 1; len--) {
      const slice = text.slice(i, i + len);
      // Skip single pure-kana characters to avoid over-highlighting particles
      if (len === 1 && !HAS_KANJI_REGEX.test(slice)) continue;
      const hit = map.get(slice);
      if (hit) {
        matchedEntry = hit;
        matchedLen = len;
        break;
      }
    }

    if (matchedEntry && matchedLen > 0) {
      if (plainBuffer) {
        tokens.push({ text: plainBuffer, matched: false });
        plainBuffer = '';
      }
      tokens.push({
        text: text.slice(i, i + matchedLen),
        matched: true,
        entry: matchedEntry,
      });
      i += matchedLen;
    } else {
      plainBuffer += text[i];
      i += 1;
    }
  }

  if (plainBuffer) {
    tokens.push({ text: plainBuffer, matched: false });
  }

  return tokens;
}
