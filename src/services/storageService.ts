/**
 * Storage & Persistence Service for Kanji Michi
 * Handles offline localStorage persistence, daily streaks, SRS flashcards,
 * and safe progress migration from legacy lesson schemas to Situasi Nyata.
 */

import {
  UserProgress,
  FlashcardItem,
  StudyModuleId,
  SituasiProgressEntry,
  LastPracticeActivity,
  DailyMissionsProgress,
  PracticeType,
} from '../types';
import {
  auth,
  saveProgressToCloud,
  flushProgressToCloudNow,
} from './firebase';
import {
  computeActivityStats,
  getLocalDateKey,
  sanitizeDailyActivityLog,
  upsertDailyActivity,
} from '../utils/activityHistory';
import { resolveKanaCompletion } from '../utils/progressMetrics';
import { DailyMissionEventType } from '../config/dailyMissions';

export const STORAGE_KEY_PROGRESS = 'kanjimichi_user_progress_v1';
export const STORAGE_KEY_FLASHCARDS = 'kanjimichi_flashcards_v1';
export const STORAGE_KEY_SETTINGS = 'kanjimichi_settings_v1';
export const STORAGE_KEY_PENDING_SYNC = 'kanjimichi_pending_cloud_sync_v1';
export const STORAGE_KEY_JLPT_RESUME = 'kanjimichi_jlpt_resume_v1';
const STORAGE_KEY_RECENT_QUIZ_IDS = 'kanjimichi_recent_quiz_ids_v1';
const STORAGE_KEY_QUIZ_ITEM_STATS = 'kanjimichi_quiz_item_stats_v1';

export interface AppSettings {
  showRomaji: boolean;
  showFurigana: boolean;
  defaultAudioSpeed: number; // 0.5, 0.75, 1.0
  preferredVoiceIndex: number;
  userName: string;
  userGoal: string; // e.g. "Kerja di Jepang / Kaigo", "Kuliah", "JLPT N3"
  supabaseUrl?: string;
  supabaseAnonKey?: string;
}

const DEFAULT_SETTINGS: AppSettings = {
  showRomaji: true,
  showFurigana: true,
  defaultAudioSpeed: 1.0,
  preferredVoiceIndex: 0,
  userName: 'Pembelajar Bahasa Jepang',
  userGoal: 'Persiapan Kerja & JLPT N3 di Jepang',
};

function getTodayString(): string {
  return getLocalDateKey(new Date());
}

const VALID_STUDY_MODULES: StudyModuleId[] = [
  'hiragana',
  'katakana',
  'kanji',
  'vocabulary',
  'grammar',
  'situasi',
];

const VALID_PRACTICE_TYPES: PracticeType[] = [
  'listening',
  'speaking',
  'jlpt',
  'situasi',
];

function mapLegacyModuleId(raw: unknown): StudyModuleId | undefined {
  if (raw === 'lessons') return 'situasi';
  if (typeof raw === 'string' && VALID_STUDY_MODULES.includes(raw as StudyModuleId)) {
    return raw as StudyModuleId;
  }
  return undefined;
}

export function getCompletedSituasiCount(progress?: Partial<UserProgress> | null): number {
  if (!progress?.situasiProgress || typeof progress.situasiProgress !== 'object') {
    return 0;
  }
  return Object.values(progress.situasiProgress).filter(
    (entry) => Boolean(entry?.quizCompleted)
  ).length;
}

function sanitizeDailyMissions(
  raw: Partial<DailyMissionsProgress> | null | undefined,
  today: string
): DailyMissionsProgress {
  if (!raw || typeof raw !== 'object' || raw.date !== today) {
    return {
      date: today,
      listenCount: 0,
      speakCount: 0,
      quizCount: 0,
      countedEventKeys: [],
    };
  }
  return {
    date: today,
    listenCount: Math.max(0, Math.round(Number(raw.listenCount) || 0)),
    speakCount: Math.max(0, Math.round(Number(raw.speakCount) || 0)),
    quizCount: Math.max(0, Math.round(Number(raw.quizCount) || 0)),
    countedEventKeys: Array.isArray(raw.countedEventKeys)
      ? Array.from(new Set(raw.countedEventKeys.filter((k): k is string => typeof k === 'string')))
      : [],
  };
}

function sanitizeLastPracticeActivity(
  raw: Partial<LastPracticeActivity> | null | undefined
): LastPracticeActivity | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  if (
    typeof raw.type !== 'string' ||
    !VALID_PRACTICE_TYPES.includes(raw.type as PracticeType) ||
    typeof raw.itemId !== 'string' ||
    !raw.itemId.trim()
  ) {
    return undefined;
  }
  const safeTotal = Math.max(1, Math.round(Number(raw.total) || 1));
  const safePos = Math.min(safeTotal, Math.max(0, Math.round(Number(raw.position) || 0)));
  return {
    type: raw.type as PracticeType,
    itemId: raw.itemId,
    title: typeof raw.title === 'string' && raw.title.trim() ? raw.title : raw.itemId,
    position: safePos,
    total: safeTotal,
    positionLabel:
      typeof raw.positionLabel === 'string' && raw.positionLabel.trim()
        ? raw.positionLabel
        : `${safePos} dari ${safeTotal}`,
    completed: Boolean(raw.completed),
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : new Date().toISOString(),
    ...(raw.resumeMeta && typeof raw.resumeMeta === 'object'
      ? { resumeMeta: { ...raw.resumeMeta } }
      : {}),
  };
}

function createFreshDefaultProgress(): UserProgress {
  const today = getTodayString();
  return {
    userLevel: 'N5',
    streakDays: 0,
    lastActiveDate: today,
    totalStudyMinutes: 0,
    completedLessons: [],
    situasiProgress: {},
    dailyActivityLog: {},
    hiraganaQuizPassed: false,
    katakanaQuizPassed: false,
    hiraganaCompleted: false,
    katakanaCompleted: false,
    dailyMissions: {
      date: today,
      listenCount: 0,
      speakCount: 0,
      quizCount: 0,
      countedEventKeys: [],
    },
    masteredVocab: [],
    masteredKanji: [],
    completedGrammar: [],
    bookmarkedVocab: [],
    bookmarkedKanji: [],
    bookmarkedGrammar: [],
    visitedStudyModules: [],
    dailyGoal: {
      vocabTarget: 10,
      grammarTarget: 1,
      studyMinutesTarget: 30,
      quizTarget: 5,
    },
    dailyTodayStats: {
      date: today,
      vocabLearned: 0,
      grammarLearned: 0,
      minutesSpent: 0,
      quizzesCompleted: 0,
      shadowingDone: false,
    },
    jlptTestHistory: [],
    dailyRoutineLog: [],
  };
}

export function normalizeProgress(raw: Partial<UserProgress> | null | undefined): UserProgress {
  const today = getTodayString();
  const base = createFreshDefaultProgress();
  if (!raw || typeof raw !== 'object') return base;

  const visitedRaw = Array.isArray(raw.visitedStudyModules) ? raw.visitedStudyModules : [];
  const visitedNormalized = Array.from(
    new Set(
      visitedRaw
        .map((m) => mapLegacyModuleId(m))
        .filter((m): m is StudyModuleId => Boolean(m))
    )
  );

  const lastStudied = mapLegacyModuleId(raw.lastStudiedModule);

  const rawSituasi =
    raw.situasiProgress && typeof raw.situasiProgress === 'object' ? raw.situasiProgress : {};
  const cleanSituasi: Record<string, SituasiProgressEntry> = {};
  for (const [key, val] of Object.entries(rawSituasi)) {
    if (val && typeof val === 'object') {
      cleanSituasi[key] = {
        dialogueRead: Boolean((val as SituasiProgressEntry).dialogueRead),
        quizCompleted: Boolean((val as SituasiProgressEntry).quizCompleted),
        ...(typeof (val as SituasiProgressEntry).quizScore === 'number'
          ? { quizScore: (val as SituasiProgressEntry).quizScore }
          : {}),
        ...(typeof (val as SituasiProgressEntry).completedAt === 'string'
          ? { completedAt: (val as SituasiProgressEntry).completedAt }
          : {}),
      };
    }
  }

  const dailyTodayStats =
    raw.dailyTodayStats?.date === today
      ? {
          date: today,
          vocabLearned: Math.max(0, Number(raw.dailyTodayStats.vocabLearned) || 0),
          grammarLearned: Math.max(0, Number(raw.dailyTodayStats.grammarLearned) || 0),
          minutesSpent: Math.max(0, Number(raw.dailyTodayStats.minutesSpent) || 0),
          quizzesCompleted: Math.max(0, Number(raw.dailyTodayStats.quizzesCompleted) || 0),
          shadowingDone: Boolean(raw.dailyTodayStats.shadowingDone),
        }
      : {
          date: today,
          vocabLearned: 0,
          grammarLearned: 0,
          minutesSpent: 0,
          quizzesCompleted: 0,
          shadowingDone: false,
        };

  const cleanActivityLog = sanitizeDailyActivityLog(raw.dailyActivityLog);
  const activityStats = computeActivityStats(cleanActivityLog, new Date());

  const masteredVocab = Array.isArray(raw.masteredVocab)
    ? Array.from(new Set(raw.masteredVocab.filter((x): x is string => typeof x === 'string')))
    : [];
  const masteredKanji = Array.isArray(raw.masteredKanji)
    ? Array.from(new Set(raw.masteredKanji.filter((x): x is string => typeof x === 'string')))
    : [];
  const completedGrammar = Array.isArray(raw.completedGrammar)
    ? Array.from(new Set(raw.completedGrammar.filter((x): x is string => typeof x === 'string')))
    : [];

  const hiraganaQuizPassed = Boolean(raw.hiraganaQuizPassed);
  const katakanaQuizPassed = Boolean(raw.katakanaQuizPassed);
  const kanaCompletion = resolveKanaCompletion({
    hiraganaQuizPassed,
    katakanaQuizPassed,
    masteredKanji,
    masteredVocab,
  });

  const lastPracticeActivity = sanitizeLastPracticeActivity(raw.lastPracticeActivity);
  const dailyMissions = sanitizeDailyMissions(raw.dailyMissions, today);

  return {
    userLevel: raw.userLevel === 'N4' || raw.userLevel === 'N3' ? raw.userLevel : 'N5',
    streakDays: activityStats.currentStreak,
    lastActiveDate: typeof raw.lastActiveDate === 'string' ? raw.lastActiveDate : today,
    totalStudyMinutes:
      typeof raw.totalStudyMinutes === 'number'
        ? Math.max(0, raw.totalStudyMinutes)
        : base.totalStudyMinutes,
    // Legacy completedLessons ignored for Situasi Nyata migration (starts cleanly at 0 / 10)
    completedLessons: [],
    situasiProgress: cleanSituasi,
    dailyActivityLog: cleanActivityLog,
    hiraganaQuizPassed,
    katakanaQuizPassed,
    hiraganaCompleted: kanaCompletion.hiraganaCompleted,
    katakanaCompleted: kanaCompletion.katakanaCompleted,
    ...(lastPracticeActivity ? { lastPracticeActivity } : {}),
    dailyMissions,
    masteredVocab,
    masteredKanji,
    completedGrammar,
    bookmarkedVocab: Array.isArray(raw.bookmarkedVocab) ? raw.bookmarkedVocab : [],
    bookmarkedKanji: Array.isArray(raw.bookmarkedKanji) ? raw.bookmarkedKanji : [],
    bookmarkedGrammar: Array.isArray(raw.bookmarkedGrammar) ? raw.bookmarkedGrammar : [],
    ...(lastStudied ? { lastStudiedModule: lastStudied } : {}),
    visitedStudyModules: visitedNormalized,
    dailyGoal: {
      vocabTarget: raw.dailyGoal?.vocabTarget || base.dailyGoal.vocabTarget,
      grammarTarget: raw.dailyGoal?.grammarTarget || base.dailyGoal.grammarTarget,
      studyMinutesTarget: raw.dailyGoal?.studyMinutesTarget || base.dailyGoal.studyMinutesTarget,
      quizTarget: raw.dailyGoal?.quizTarget || base.dailyGoal.quizTarget,
    },
    dailyTodayStats,
    jlptTestHistory: Array.isArray(raw.jlptTestHistory) ? raw.jlptTestHistory : [],
    dailyRoutineLog: Array.isArray(raw.dailyRoutineLog) ? raw.dailyRoutineLog : [],
  };
}

const DEFAULT_FLASHCARDS: FlashcardItem[] = [
  {
    id: 'fc-1',
    type: 'vocab',
    frontJapanese: '私 (わたし)',
    frontSub: 'watashi',
    backIndonesian: 'Saya / Aku',
    exampleSentence: '私は学生です。 (Watashi wa gakusei desu)',
    level: 'N5',
    deckName: 'Kosakata Dasar N5',
    intervalDays: 3,
    easeFactor: 2.5,
    repetitions: 2,
    nextReviewDate: getTodayString(),
    status: 'learning',
  },
  {
    id: 'fc-2',
    type: 'vocab',
    frontJapanese: '先生 (せんせい)',
    frontSub: 'sensei',
    backIndonesian: 'Guru / Dosen / Dokter',
    exampleSentence: '田中さんは先生です。 (Tanaka-san wa sensei desu)',
    level: 'N5',
    deckName: 'Kosakata Dasar N5',
    intervalDays: 7,
    easeFactor: 2.6,
    repetitions: 4,
    nextReviewDate: getTodayString(),
    status: 'mastered',
  },
  {
    id: 'fc-3',
    type: 'kanji',
    frontJapanese: '日',
    frontSub: 'Onyomi: ニチ, ジツ | Kunyomi: ひ, -び, -か',
    backIndonesian: 'Matahari / Hari (JLPT N5)',
    exampleSentence: '日曜日 (にちようび) - Hari Minggu',
    level: 'N5',
    deckName: 'Kanji N5 Inti',
    intervalDays: 1,
    easeFactor: 2.2,
    repetitions: 1,
    nextReviewDate: getTodayString(),
    status: 'difficult',
  },
  {
    id: 'fc-4',
    type: 'vocab',
    frontJapanese: '介護 (かいご)',
    frontSub: 'kaigo',
    backIndonesian: 'Perawatan lansia / Caregiver (Tokutei Ginou)',
    exampleSentence: '日本で介護の仕事をします。 (Nihon de kaigo no shigoto o shimasu)',
    level: 'N4',
    deckName: 'Kerja & Kaigo',
    intervalDays: 1,
    easeFactor: 2.5,
    repetitions: 0,
    nextReviewDate: getTodayString(),
    status: 'new',
  },
  {
    id: 'fc-5',
    type: 'vocab',
    frontJapanese: 'すみません',
    frontSub: 'sumimasen',
    backIndonesian: 'Permisi / Maaf / Terima kasih',
    exampleSentence: 'すみません、駅はどこですか。 (Sumimasen, eki wa doko desu ka)',
    level: 'N5',
    deckName: 'Percakapan Harian',
    intervalDays: 4,
    easeFactor: 2.5,
    repetitions: 3,
    nextReviewDate: getTodayString(),
    status: 'mastered',
  },
];

export function markPendingCloudSync(): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY_PENDING_SYNC, new Date().toISOString());
    }
  } catch {}
}

export function clearPendingCloudSync(): void {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY_PENDING_SYNC);
    }
  } catch {}
}

export function hasPendingCloudSync(): boolean {
  try {
    if (typeof localStorage === 'undefined') return false;
    return Boolean(localStorage.getItem(STORAGE_KEY_PENDING_SYNC));
  } catch {
    return false;
  }
}

export const storageService = {
  getProgress(): UserProgress {
    try {
      const data = localStorage.getItem(STORAGE_KEY_PROGRESS);
      if (!data) return createFreshDefaultProgress();
      const parsed = JSON.parse(data) as Partial<UserProgress>;
      return normalizeProgress(parsed);
    } catch {
      return createFreshDefaultProgress();
    }
  },

  saveProgress(progress: UserProgress, options?: { skipCloudSync?: boolean }): UserProgress {
    const clean = normalizeProgress(progress);
    try {
      localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(clean));
    } catch (e) {
      console.warn('Failed to save progress to localStorage', e);
    }

    if (!options?.skipCloudSync) {
      markPendingCloudSync();
      if (auth.currentUser?.uid) {
        saveProgressToCloud(auth.currentUser.uid, clean, () => {
          clearPendingCloudSync();
        });
      }
    }
    return clean;
  },

  /**
   * Atomic read-modify-write helper preventing stale state overwrites across consecutive calls.
   */
  updateProgress(updater: (current: UserProgress) => UserProgress): UserProgress {
    const current = this.getProgress();
    const next = updater(current);
    return this.saveProgress(next);
  },

  async flushPendingCloudSync(): Promise<boolean> {
    if (!auth.currentUser?.uid || !hasPendingCloudSync()) return false;
    const current = this.getProgress();
    const ok = await flushProgressToCloudNow(auth.currentUser.uid, current);
    if (ok) {
      clearPendingCloudSync();
    }
    return ok;
  },

  incrementStudyMinutes(minutesToAdd: number = 1): UserProgress {
    return this.updateProgress((progress) => {
      const today = getTodayString();
      return {
        ...progress,
        totalStudyMinutes: progress.totalStudyMinutes + Math.max(0, minutesToAdd),
        dailyTodayStats: {
          ...progress.dailyTodayStats,
          minutesSpent: progress.dailyTodayStats.minutesSpent + Math.max(0, minutesToAdd),
        },
        dailyActivityLog: upsertDailyActivity(
          progress.dailyActivityLog,
          today,
          0,
          minutesToAdd
        ),
      };
    });
  },

  recordLearningActivity(
    cardsDelta: number = 1,
    minutesDelta: number = 0
  ): UserProgress {
    return this.updateProgress((progress) => {
      const today = getTodayString();
      const safeCards = Math.max(0, cardsDelta);
      const safeMinutes = Math.max(0, minutesDelta);
      return {
        ...progress,
        lastActiveDate: safeCards > 0 ? today : progress.lastActiveDate,
        totalStudyMinutes: progress.totalStudyMinutes + safeMinutes,
        dailyTodayStats: {
          ...progress.dailyTodayStats,
          minutesSpent: progress.dailyTodayStats.minutesSpent + safeMinutes,
        },
        dailyActivityLog: upsertDailyActivity(
          progress.dailyActivityLog,
          today,
          safeCards,
          safeMinutes
        ),
      };
    });
  },

  /**
   * Event-driven daily mission tracker with strict event-key deduplication
   * against rapid double-taps, page refreshes, and revisiting the same item today.
   */
  recordDailyMissionEvent(
    type: DailyMissionEventType,
    amount: number = 1,
    dedupeKey?: string
  ): UserProgress {
    const safeAmount = Math.max(1, Math.round(amount));
    return this.updateProgress((progress) => {
      const today = getTodayString();
      const dm = sanitizeDailyMissions(progress.dailyMissions, today);
      const normalizedKey = dedupeKey?.trim();
      if (normalizedKey && dm.countedEventKeys.includes(normalizedKey)) {
        return progress;
      }

      const nextMissions: DailyMissionsProgress = {
        ...dm,
        listenCount: dm.listenCount + (type === 'listen' ? safeAmount : 0),
        speakCount: dm.speakCount + (type === 'speak' ? safeAmount : 0),
        quizCount: dm.quizCount + (type === 'quiz' ? safeAmount : 0),
        countedEventKeys: normalizedKey
          ? [...dm.countedEventKeys, normalizedKey]
          : dm.countedEventKeys,
      };

      return {
        ...progress,
        lastActiveDate: today,
        dailyMissions: nextMissions,
        dailyTodayStats: {
          ...progress.dailyTodayStats,
          ...(type === 'speak' ? { shadowingDone: true } : {}),
        },
        // Any real study event ensures today counts toward the active calendar & streak (>= 1 activity)
        dailyActivityLog: upsertDailyActivity(progress.dailyActivityLog, today, 1, 0),
      };
    });
  },

  setLastPracticeActivity(activity: LastPracticeActivity): UserProgress {
    return this.updateProgress((progress) => ({
      ...progress,
      lastPracticeActivity: activity,
    }));
  },

  markKanaQuizPassed(bank: 'hiragana' | 'katakana'): UserProgress {
    return this.updateProgress((progress) => ({
      ...progress,
      ...(bank === 'hiragana' ? { hiraganaQuizPassed: true } : { katakanaQuizPassed: true }),
    }));
  },

  updateStudyTime(minutesToAdd: number): UserProgress {
    return this.incrementStudyMinutes(minutesToAdd);
  },

  toggleBookmark(type: 'vocab' | 'kanji' | 'grammar', id: string): boolean {
    let isBookmarked = false;
    this.updateProgress((progress) => {
      const next = { ...progress };
      if (type === 'vocab') {
        if (next.bookmarkedVocab.includes(id)) {
          next.bookmarkedVocab = next.bookmarkedVocab.filter((x) => x !== id);
        } else {
          next.bookmarkedVocab = [...next.bookmarkedVocab, id];
          isBookmarked = true;
        }
      } else if (type === 'kanji') {
        if (next.bookmarkedKanji.includes(id)) {
          next.bookmarkedKanji = next.bookmarkedKanji.filter((x) => x !== id);
        } else {
          next.bookmarkedKanji = [...next.bookmarkedKanji, id];
          isBookmarked = true;
        }
      } else if (type === 'grammar') {
        if (next.bookmarkedGrammar.includes(id)) {
          next.bookmarkedGrammar = next.bookmarkedGrammar.filter((x) => x !== id);
        } else {
          next.bookmarkedGrammar = [...next.bookmarkedGrammar, id];
          isBookmarked = true;
        }
      }
      return next;
    });
    return isBookmarked;
  },

  toggleMastered(
    type: 'vocab' | 'kanji' | 'grammar',
    id: string
  ): { isMastered: boolean; progress: UserProgress } {
    let isMastered = false;
    const progress = this.updateProgress((prev) => {
      const today = getTodayString();
      const next: UserProgress = {
        ...prev,
        masteredVocab: [...prev.masteredVocab],
        masteredKanji: [...prev.masteredKanji],
        completedGrammar: [...prev.completedGrammar],
        dailyTodayStats: { ...prev.dailyTodayStats },
      };

      if (type === 'vocab') {
        if (next.masteredVocab.includes(id)) {
          next.masteredVocab = next.masteredVocab.filter((x) => x !== id);
          next.dailyTodayStats.vocabLearned = Math.max(0, next.dailyTodayStats.vocabLearned - 1);
          isMastered = false;
        } else {
          next.masteredVocab.push(id);
          next.dailyTodayStats.vocabLearned += 1;
          isMastered = true;
        }
      } else if (type === 'kanji') {
        if (next.masteredKanji.includes(id)) {
          next.masteredKanji = next.masteredKanji.filter((x) => x !== id);
          isMastered = false;
        } else {
          next.masteredKanji.push(id);
          isMastered = true;
        }
      } else if (type === 'grammar') {
        if (next.completedGrammar.includes(id)) {
          next.completedGrammar = next.completedGrammar.filter((x) => x !== id);
          next.dailyTodayStats.grammarLearned = Math.max(0, next.dailyTodayStats.grammarLearned - 1);
          isMastered = false;
        } else {
          next.completedGrammar.push(id);
          next.dailyTodayStats.grammarLearned += 1;
          isMastered = true;
        }
      }

      if (isMastered) {
        next.lastActiveDate = today;
        next.dailyActivityLog = upsertDailyActivity(next.dailyActivityLog, today, 1, 0);
      }

      return next;
    });

    return { isMastered, progress };
  },

  markMastered(type: 'vocab' | 'kanji' | 'grammar', id: string): UserProgress {
    const { progress } = this.toggleMastered(type, id);
    return progress;
  },

  markSituasiDialogueRead(situasiId: string): UserProgress {
    return this.updateProgress((progress) => {
      const today = getTodayString();
      const map = { ...(progress.situasiProgress || {}) };
      const existing = map[situasiId];
      if (existing?.dialogueRead) {
        return progress;
      }
      map[situasiId] = {
        dialogueRead: true,
        quizCompleted: Boolean(existing?.quizCompleted),
        ...(typeof existing?.quizScore === 'number' ? { quizScore: existing.quizScore } : {}),
        ...(existing?.completedAt ? { completedAt: existing.completedAt } : {}),
      };
      return {
        ...progress,
        lastActiveDate: today,
        situasiProgress: map,
        dailyActivityLog: upsertDailyActivity(progress.dailyActivityLog, today, 1, 0),
      };
    });
  },

  saveSituasiQuizResult(situasiId: string, correct: number, total: number): UserProgress {
    return this.updateProgress((progress) => {
      const today = getTodayString();
      const scorePct = total > 0 ? Math.round((correct / total) * 100) : 100;
      const map = { ...(progress.situasiProgress || {}) };
      const existing = map[situasiId];
      map[situasiId] = {
        dialogueRead: true,
        quizCompleted: true,
        quizScore: Math.max(existing?.quizScore ?? 0, scorePct),
        completedAt: new Date().toISOString(),
      };

      return {
        ...progress,
        lastActiveDate: today,
        situasiProgress: map,
        dailyTodayStats: {
          ...progress.dailyTodayStats,
          quizzesCompleted: progress.dailyTodayStats.quizzesCompleted + 1,
        },
        dailyActivityLog: upsertDailyActivity(
          progress.dailyActivityLog,
          today,
          Math.max(1, total),
          0
        ),
      };
    });
  },

  toggleSituasiCompleted(situasiId: string): UserProgress {
    return this.updateProgress((progress) => {
      const today = getTodayString();
      const map = { ...(progress.situasiProgress || {}) };
      const existing = map[situasiId];
      const nextDone = !existing?.quizCompleted;
      map[situasiId] = {
        dialogueRead: nextDone ? true : Boolean(existing?.dialogueRead),
        quizCompleted: nextDone,
        ...(typeof existing?.quizScore === 'number' ? { quizScore: existing.quizScore } : {}),
        ...(nextDone ? { completedAt: new Date().toISOString() } : {}),
      };
      return {
        ...progress,
        ...(nextDone ? { lastActiveDate: today } : {}),
        situasiProgress: map,
        dailyActivityLog: nextDone
          ? upsertDailyActivity(progress.dailyActivityLog, today, 1, 0)
          : progress.dailyActivityLog,
      };
    });
  },

  recordVocabStudy(count: number = 1): UserProgress {
    return this.updateProgress((progress) => {
      const today = getTodayString();
      return {
        ...progress,
        lastActiveDate: today,
        dailyTodayStats: {
          ...progress.dailyTodayStats,
          vocabLearned: progress.dailyTodayStats.vocabLearned + count,
        },
        dailyActivityLog: upsertDailyActivity(
          progress.dailyActivityLog,
          today,
          Math.max(1, count),
          0
        ),
      };
    });
  },

  recordStudyModuleVisit(moduleId: StudyModuleId): UserProgress {
    const current = this.getProgress();
    const visited = Array.isArray(current.visitedStudyModules)
      ? current.visitedStudyModules
      : [];
    const nextVisited = visited.includes(moduleId) ? visited : [...visited, moduleId];
    if (
      current.lastStudiedModule === moduleId &&
      nextVisited.length === visited.length
    ) {
      return current;
    }
    return this.updateProgress((progress) => ({
      ...progress,
      lastStudiedModule: moduleId,
      visitedStudyModules: nextVisited,
    }));
  },

  getFlashcards(): FlashcardItem[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY_FLASHCARDS);
      if (!data) return DEFAULT_FLASHCARDS;
      const cards = JSON.parse(data) as FlashcardItem[];
      return cards.map((c) => ({
        ...c,
        deckName:
          c.deckName === 'Dasar Minna 1'
            ? 'Kosakata Dasar N5'
            : c.deckName === 'Irodori Percakapan'
            ? 'Percakapan Harian'
            : c.deckName,
        backIndonesian: c.backIndonesian.replace(/\s*\(Irodori\)/gi, ''),
      }));
    } catch {
      return DEFAULT_FLASHCARDS;
    }
  },

  saveFlashcards(cards: FlashcardItem[]): void {
    try {
      localStorage.setItem(STORAGE_KEY_FLASHCARDS, JSON.stringify(cards));
    } catch (e) {
      console.warn('Failed to save flashcards', e);
    }
  },

  addFlashcard(card: Omit<FlashcardItem, 'id' | 'intervalDays' | 'easeFactor' | 'repetitions' | 'nextReviewDate' | 'status'>): void {
    const cards = this.getFlashcards();
    const newCard: FlashcardItem = {
      ...card,
      id: `fc-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      intervalDays: 1,
      easeFactor: 2.5,
      repetitions: 0,
      nextReviewDate: getTodayString(),
      status: 'new',
    };
    cards.unshift(newCard);
    this.saveFlashcards(cards);
  },

  updateCardSRS(cardId: string, rating: 'difficult' | 'learning' | 'mastered'): void {
    const cards = this.getFlashcards();
    const idx = cards.findIndex(c => c.id === cardId);
    if (idx === -1) return;

    const card = cards[idx];
    const today = new Date();

    if (rating === 'difficult') {
      card.repetitions = 0;
      card.intervalDays = 1;
      card.easeFactor = Math.max(1.3, card.easeFactor - 0.2);
      card.status = 'difficult';
    } else if (rating === 'learning') {
      card.repetitions += 1;
      card.intervalDays = Math.max(1, Math.round(card.intervalDays * 1.5));
      card.status = 'learning';
    } else {
      card.repetitions += 1;
      card.intervalDays = Math.round(card.intervalDays * card.easeFactor);
      card.easeFactor += 0.15;
      card.status = 'mastered';
    }

    const nextDate = new Date();
    nextDate.setDate(today.getDate() + card.intervalDays);
    card.nextReviewDate = nextDate.toISOString().split('T')[0];
    card.lastReviewedAt = new Date().toISOString();

    cards[idx] = card;
    this.saveFlashcards(cards);
  },

  getSettings(): AppSettings {
    try {
      const data = localStorage.getItem(STORAGE_KEY_SETTINGS);
      if (!data) return DEFAULT_SETTINGS;
      return { ...DEFAULT_SETTINGS, ...JSON.parse(data) };
    } catch {
      return DEFAULT_SETTINGS;
    }
  },

  saveSettings(settings: AppSettings): void {
    try {
      localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.warn('Failed to save settings', e);
    }
  },

  resetAllProgress(): void {
    try {
      localStorage.removeItem(STORAGE_KEY_PROGRESS);
      localStorage.removeItem(STORAGE_KEY_FLASHCARDS);
      localStorage.removeItem(STORAGE_KEY_JLPT_RESUME);
      localStorage.removeItem(STORAGE_KEY_RECENT_QUIZ_IDS);
      localStorage.removeItem(STORAGE_KEY_QUIZ_ITEM_STATS);
      localStorage.removeItem(STORAGE_KEY_PENDING_SYNC);
    } catch {}
  },
};

