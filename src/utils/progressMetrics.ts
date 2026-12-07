/**
 * Shared Pure Progress Calculations & Audit Helpers
 * Single source of truth for roadmap percentages, percentage formatting (<1% / 1 decimal),
 * Hiragana/Katakana completion rules, daily mission status, and Lanjutkan resolution.
 */

import {
  JLPTLevel,
  LastPracticeActivity,
  PageId,
  PracticeType,
  UserProgress,
} from '../types';
import {
  DAILY_MISSIONS_CONFIG,
  DailyMissionConfig,
  DailyMissionEventType,
} from '../config/dailyMissions';
import { getLocalDateKey } from './activityHistory';
import { LISTENING_DATA } from '../data/listeningData';
import { SPEAKING_DATA } from '../data/speakingData';
import { SITUASI_DATA } from '../data/situasiData';

export interface FormattedProgressPercent {
  rawPercent: number;
  label: string;
  minVisibleRatio: number;
}

export interface CurriculumTotalCounts {
  kanji: number;
  vocab: number;
  grammar: number;
  situasi: number;
}

export interface RoadmapProgressSummary {
  completedKanji: number;
  completedVocab: number;
  completedGrammar: number;
  completedSituasi: number;
  completedUnits: number;
  totalUnits: number;
  percent: FormattedProgressPercent;
  visualWidth: number;
}

export interface ResolvedDailyMissionItem extends DailyMissionConfig {
  current: number;
  completed: boolean;
  ratio: number;
}

export interface ResolvedDailyMissionsSummary {
  date: string;
  items: ResolvedDailyMissionItem[];
  completedCount: number;
  totalCount: number;
  allCompleted: boolean;
}

export interface ResolvedContinuePracticeItem {
  isFallbackNext: boolean;
  type: PracticeType;
  itemId: string;
  title: string;
  position: number;
  total: number;
  positionLabel: string;
  progressRatio: number;
  pageId: PageId;
  resumeMeta: NonNullable<LastPracticeActivity['resumeMeta']>;
}

/**
 * Formats mastery percentage consistently without falsely rounding small non-zero values:
 * - 0 items -> "0%"
 * - 0 < pct < 0.1 -> "<0.1%"
 * - 0.1 <= pct < 10 -> 1 decimal place (e.g. 3 / 600 = "0.5%", 30 / 600 = "5%")
 * - >= 10 -> integer percentage (e.g. "12%")
 */
export function formatProgressPercent(done: number, total: number): FormattedProgressPercent {
  if (total <= 0 || done <= 0) {
    return {
      rawPercent: 0,
      label: '0%',
      minVisibleRatio: 0,
    };
  }
  const rawPercent = Math.min(100, Math.max(0, (done / total) * 100));
  let label: string;
  if (rawPercent < 0.1) {
    label = '<0.1%';
  } else if (rawPercent < 10) {
    const roundedOneDec = Number(rawPercent.toFixed(1));
    label = `${roundedOneDec}%`;
  } else {
    label = `${Math.round(rawPercent)}%`;
  }

  return {
    rawPercent,
    label,
    minVisibleRatio: 0.04,
  };
}

/**
 * Canonical JLPT N3 roadmap calculation shared by Beranda, Sidebar, and Progres.
 */
export function computeJlptRoadmapProgress(
  progress: Partial<UserProgress> | null | undefined,
  totalCounts: CurriculumTotalCounts
): RoadmapProgressSummary {
  const completedKanji = Array.isArray(progress?.masteredKanji) ? progress!.masteredKanji.length : 0;
  const completedVocab = Array.isArray(progress?.masteredVocab) ? progress!.masteredVocab.length : 0;
  const completedGrammar = Array.isArray(progress?.completedGrammar)
    ? progress!.completedGrammar.length
    : 0;
  const completedSituasi =
    progress?.situasiProgress && typeof progress.situasiProgress === 'object'
      ? Object.values(progress.situasiProgress).filter((e) => Boolean(e?.quizCompleted)).length
      : 0;

  const totalUnits =
    Math.max(0, totalCounts.kanji) +
    Math.max(0, totalCounts.vocab) +
    Math.max(0, totalCounts.grammar) +
    Math.max(0, totalCounts.situasi);

  const completedUnits = completedKanji + completedVocab + completedGrammar + completedSituasi;
  const percent = formatProgressPercent(completedUnits, totalUnits);
  const visualWidth = completedUnits > 0 ? Math.max(percent.rawPercent, 4) : 0;

  return {
    completedKanji,
    completedVocab,
    completedGrammar,
    completedSituasi,
    completedUnits,
    totalUnits,
    percent,
    visualWidth,
  };
}

/**
 * Agreed Hiragana & Katakana completion rule:
 * Completed ONLY if the respective kana quiz was passed (>= 70%)
 * OR the learner already has mastery progress in Kanji or Kotoba.
 * Opening the page alone never marks Kana complete.
 */
export function resolveKanaCompletion(
  progress: Partial<UserProgress> | null | undefined
): { hiraganaCompleted: boolean; katakanaCompleted: boolean } {
  const hasKanjiOrVocabProgress =
    (Array.isArray(progress?.masteredKanji) && progress!.masteredKanji.length > 0) ||
    (Array.isArray(progress?.masteredVocab) && progress!.masteredVocab.length > 0);

  return {
    hiraganaCompleted: Boolean(progress?.hiraganaQuizPassed || hasKanjiOrVocabProgress),
    katakanaCompleted: Boolean(progress?.katakanaQuizPassed || hasKanjiOrVocabProgress),
  };
}

function getMissionEventCount(
  progress: Partial<UserProgress> | null | undefined,
  eventType: DailyMissionEventType,
  todayKey: string
): number {
  const dm = progress?.dailyMissions;
  if (!dm || dm.date !== todayKey) return 0;
  if (eventType === 'listen') return Math.max(0, Number(dm.listenCount) || 0);
  if (eventType === 'speak') return Math.max(0, Number(dm.speakCount) || 0);
  return Math.max(0, Number(dm.quizCount) || 0);
}

/**
 * Resolves today's 3 mission checklist statuses strictly from recorded dailyMissions events.
 * Automatically resets at local midnight (when stored date !== todayKey).
 */
export function resolveDailyMissions(
  progress: Partial<UserProgress> | null | undefined,
  date: Date = new Date()
): ResolvedDailyMissionsSummary {
  const todayKey = getLocalDateKey(date);
  const items: ResolvedDailyMissionItem[] = DAILY_MISSIONS_CONFIG.map((cfg) => {
    const rawCount = getMissionEventCount(progress, cfg.eventType, todayKey);
    const current = Math.min(cfg.target, rawCount);
    const completed = rawCount >= cfg.target;
    const ratio = cfg.target > 0 ? Math.min(1, current / cfg.target) : 0;
    return {
      ...cfg,
      current,
      completed,
      ratio,
    };
  });

  const completedCount = items.filter((item) => item.completed).length;

  return {
    date: todayKey,
    items,
    completedCount,
    totalCount: items.length,
    allCompleted: items.length > 0 && completedCount === items.length,
  };
}

/**
 * Maps PracticeType to target PageId.
 */
export function practiceTypeToPageId(type: PracticeType): PageId {
  switch (type) {
    case 'listening':
      return 'listening';
    case 'speaking':
      return 'speaking';
    case 'jlpt':
      return 'jlpt';
    case 'situasi':
      return 'situasi';
  }
}

/**
 * Resolves the card to show in Praktik -> "Lanjutkan":
 * - Returns null if the user has never practiced yet (`!progress.lastPracticeActivity`).
 * - If the last practice activity is incomplete (`!completed`), returns exact resume point.
 * - If the last practice activity is completed (`completed === true`), resolves the next
 *   most relevant incomplete exercise so completed items are never shown.
 */
export function resolveContinuePracticeItem(
  progress: Partial<UserProgress> | null | undefined
): ResolvedContinuePracticeItem | null {
  const last = progress?.lastPracticeActivity;
  if (!last || !last.type || !last.itemId) {
    return null;
  }

  if (!last.completed) {
    const safeTotal = Math.max(1, Number(last.total) || 1);
    const safePos = Math.min(safeTotal, Math.max(0, Number(last.position) || 0));
    const ratio = Math.min(1, Math.max(0.06, safePos / safeTotal));
    return {
      isFallbackNext: false,
      type: last.type,
      itemId: last.itemId,
      title: last.title,
      position: safePos,
      total: safeTotal,
      positionLabel: last.positionLabel || `Langkah ${Math.max(1, safePos)} dari ${safeTotal}`,
      progressRatio: ratio,
      pageId: practiceTypeToPageId(last.type),
      resumeMeta: { ...(last.resumeMeta || {}) },
    };
  }

  // Last activity is completed -> pick next most relevant incomplete exercise
  const situasiProgress = progress?.situasiProgress || {};
  const nextIncompleteSituasi = SITUASI_DATA.find(
    (s) => s.id !== last.itemId && !situasiProgress[s.id]?.quizCompleted
  );

  if (last.type === 'listening') {
    const curIdx = LISTENING_DATA.findIndex((l) => l.id === last.itemId);
    const nextListening =
      curIdx !== -1 && curIdx + 1 < LISTENING_DATA.length ? LISTENING_DATA[curIdx + 1] : null;
    if (nextListening) {
      const totalLines = Math.max(1, nextListening.dialogue.length);
      return {
        isFallbackNext: true,
        type: 'listening',
        itemId: nextListening.id,
        title: `Choukai: ${nextListening.title}`,
        position: 0,
        total: totalLines,
        positionLabel: `Berikutnya · ${totalLines} baris dialog`,
        progressRatio: 0,
        pageId: 'listening',
        resumeMeta: {
          listeningScenarioId: nextListening.id,
          listeningLineIndex: 0,
        },
      };
    }
    if (nextIncompleteSituasi) {
      return {
        isFallbackNext: true,
        type: 'situasi',
        itemId: nextIncompleteSituasi.id,
        title: `Situasi Nyata: ${nextIncompleteSituasi.title}`,
        position: 0,
        total: 4,
        positionLabel: `Berikutnya · Situasi ${nextIncompleteSituasi.order}`,
        progressRatio: 0,
        pageId: 'situasi',
        resumeMeta: {
          situasiId: nextIncompleteSituasi.id,
          situasiTab: 'dialog',
        },
      };
    }
  }

  if (last.type === 'speaking') {
    const curIdx = SPEAKING_DATA.findIndex((s) => s.id === last.itemId);
    const nextSpeaking =
      curIdx !== -1 && curIdx + 1 < SPEAKING_DATA.length ? SPEAKING_DATA[curIdx + 1] : null;
    if (nextSpeaking) {
      return {
        isFallbackNext: true,
        type: 'speaking',
        itemId: nextSpeaking.id,
        title: `Kaiwa: ${nextSpeaking.category}`,
        position: 0,
        total: SPEAKING_DATA.length,
        positionLabel: `Kalimat ${(curIdx + 2)} dari ${SPEAKING_DATA.length}`,
        progressRatio: 0,
        pageId: 'speaking',
        resumeMeta: {
          speakingItemId: nextSpeaking.id,
        },
      };
    }
  }

  if (last.type === 'situasi' && nextIncompleteSituasi) {
    return {
      isFallbackNext: true,
      type: 'situasi',
      itemId: nextIncompleteSituasi.id,
      title: `Situasi Nyata: ${nextIncompleteSituasi.title}`,
      position: 0,
      total: 4,
      positionLabel: `Berikutnya · Situasi ${nextIncompleteSituasi.order}`,
      progressRatio: 0,
      pageId: 'situasi',
      resumeMeta: {
        situasiId: nextIncompleteSituasi.id,
        situasiTab: 'dialog',
      },
    };
  }

  if (last.type === 'jlpt') {
    const lvlOrder: JLPTLevel[] = ['N5', 'N4', 'N3'];
    const curLvl = last.resumeMeta?.jlptLevel || progress?.userLevel || 'N5';
    const nextLvl = lvlOrder[(lvlOrder.indexOf(curLvl) + 1) % lvlOrder.length];
    if (nextIncompleteSituasi) {
      return {
        isFallbackNext: true,
        type: 'situasi',
        itemId: nextIncompleteSituasi.id,
        title: `Situasi Nyata: ${nextIncompleteSituasi.title}`,
        position: 0,
        total: 4,
        positionLabel: `Berikutnya · Situasi ${nextIncompleteSituasi.order}`,
        progressRatio: 0,
        pageId: 'situasi',
        resumeMeta: {
          situasiId: nextIncompleteSituasi.id,
          situasiTab: 'dialog',
        },
      };
    }
    return {
      isFallbackNext: true,
      type: 'jlpt',
      itemId: `jlpt-${nextLvl}`,
      title: `Simulasi JLPT ${nextLvl}`,
      position: 0,
      total: 10,
      positionLabel: `Berikutnya · Uji level ${nextLvl}`,
      progressRatio: 0,
      pageId: 'jlpt',
      resumeMeta: {
        jlptLevel: nextLvl,
        jlptCategory: 'ALL',
      },
    };
  }

  // Final sensible fallback when a module wraps around
  if (nextIncompleteSituasi) {
    return {
      isFallbackNext: true,
      type: 'situasi',
      itemId: nextIncompleteSituasi.id,
      title: `Situasi Nyata: ${nextIncompleteSituasi.title}`,
      position: 0,
      total: 4,
      positionLabel: `Berikutnya · Situasi ${nextIncompleteSituasi.order}`,
      progressRatio: 0,
      pageId: 'situasi',
      resumeMeta: {
        situasiId: nextIncompleteSituasi.id,
        situasiTab: 'dialog',
      },
    };
  }

  const targetLvl: JLPTLevel = progress?.userLevel || 'N5';
  const fallbackListening = LISTENING_DATA[0];
  if (last.type === 'listening' && SPEAKING_DATA.length > 0) {
    const firstSpeak = SPEAKING_DATA[0];
    return {
      isFallbackNext: true,
      type: 'speaking',
      itemId: firstSpeak.id,
      title: `Kaiwa: ${firstSpeak.category}`,
      position: 0,
      total: SPEAKING_DATA.length,
      positionLabel: `Kalimat 1 dari ${SPEAKING_DATA.length}`,
      progressRatio: 0,
      pageId: 'speaking',
      resumeMeta: { speakingItemId: firstSpeak.id },
    };
  }

  if (last.type === 'speaking' && fallbackListening) {
    return {
      isFallbackNext: true,
      type: 'listening',
      itemId: fallbackListening.id,
      title: `Choukai: ${fallbackListening.title}`,
      position: 0,
      total: fallbackListening.dialogue.length,
      positionLabel: `Berikutnya · ${fallbackListening.dialogue.length} baris dialog`,
      progressRatio: 0,
      pageId: 'listening',
      resumeMeta: {
        listeningScenarioId: fallbackListening.id,
        listeningLineIndex: 0,
      },
    };
  }

  return {
    isFallbackNext: true,
    type: 'jlpt',
    itemId: `jlpt-${targetLvl}`,
    title: `Simulasi JLPT ${targetLvl}`,
    position: 0,
    total: 10,
    positionLabel: `Berikutnya · Uji level ${targetLvl}`,
    progressRatio: 0,
    pageId: 'jlpt',
    resumeMeta: {
      jlptLevel: targetLvl,
      jlptCategory: 'ALL',
    },
  };
}
