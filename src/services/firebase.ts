/**
 * Firebase Service for Kanji Michi
 * Handles Google Authentication (popup for desktop & mobile),
 * Cloud Firestore persistence, guest-to-account data migration,
 * and multi-device real-time synchronization.
 */

import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  User,
  browserLocalPersistence,
  setPersistence,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';
import { UserProgress } from '../types';
import {
  computeActivityStats,
  getLocalDateKey,
  mergeDailyActivityLogs,
} from '../utils/activityHistory';
import { resolveKanaCompletion } from '../utils/progressMetrics';

function resolveApiKey(): string {
  const envVal = import.meta.env?.VITE_FIREBASE_API_KEY;
  if (typeof envVal === 'string') {
    const cleaned = envVal.trim().replace(/^["']|["']$/g, '');
    if (cleaned.startsWith('AIzaSy') && !cleaned.includes('MY_')) {
      return cleaned;
    }
  }
  return 'AIzaSyBqVW4jIaR0B6ouA8QCODR58Ba39jWCcuc';
}

function resolveProjectId(): string {
  const envVal = import.meta.env?.VITE_FIREBASE_PROJECT_ID;
  if (typeof envVal === 'string') {
    const cleaned = envVal.trim().replace(/^["']|["']$/g, '');
    if (cleaned && !cleaned.includes('MY_')) {
      return cleaned;
    }
  }
  return 'kanji-michi-app';
}

const resolvedProjectId = resolveProjectId();

const firebaseConfig = {
  apiKey: resolveApiKey(),
  authDomain: import.meta.env?.VITE_FIREBASE_AUTH_DOMAIN?.trim().replace(/^["']|["']$/g, '') || `${resolvedProjectId}.firebaseapp.com`,
  projectId: resolvedProjectId,
  storageBucket: import.meta.env?.VITE_FIREBASE_STORAGE_BUCKET?.trim().replace(/^["']|["']$/g, '') || `${resolvedProjectId}.firebasestorage.app`,
  messagingSenderId: '1015148487066',
  appId: '1:1015148487066:web:e8c1c7382802ca5f27da23',
};

// Initialize Firebase App singleton
export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Configure Google Auth Provider
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account',
});

// Configure local session persistence
if (typeof window !== 'undefined') {
  try {
    setPersistence(auth, browserLocalPersistence).catch((err) => {
      console.warn('Firebase persistence warning:', err);
    });
  } catch {}
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      providerInfo:
        auth.currentUser?.providerData?.map((p) => ({
          providerId: p.providerId,
          email: p.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.warn('Firestore Notice: ', JSON.stringify(errInfo));
}

/**
 * Sign in with Google Popup (Mobile & Desktop friendly)
 */
export async function signInWithGoogle(): Promise<User> {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error: any) {
    if (error?.code === 'auth/popup-closed-by-user') {
      throw new Error('Jendela login ditutup sebelum selesai.');
    }
    if (error?.code === 'auth/popup-blocked') {
      throw new Error('Browser memblokir jendela popup. Izinkan popup di peramban Anda untuk login.');
    }
    if (error?.code === 'auth/unauthorized-domain') {
      const currentDomain = typeof window !== 'undefined' ? window.location.hostname : 'domain Anda';
      throw new Error(
        `Domain "${currentDomain}" belum terdaftar. Buka Firebase Console -> Authentication -> Settings -> Authorized domains -> klik Add domain dan masukkan: ${currentDomain}`
      );
    }
    if (error?.code === 'auth/operation-not-allowed') {
      throw new Error(
        'Metode login Google belum aktif. Buka Firebase Console -> Authentication -> Sign-in method -> aktifkan "Google".'
      );
    }
    if (error?.code === 'auth/cancelled-popup-request') {
      throw new Error('Permintaan login dibatalkan karena ada jendela baru yang dibuka.');
    }
    if (
      error?.code === 'auth/invalid-api-key' ||
      error?.code === 'auth/api-key-not-valid' ||
      error?.message?.toLowerCase().includes('api-key-not-valid') ||
      error?.message?.toLowerCase().includes('api key not valid')
    ) {
      throw new Error(
        'Kunci API Firebase ditolak peramban. Jika Anda menambahkan VITE_FIREBASE_API_KEY di dashboard Vercel, pastikan nilainya TIDAK mengandung tanda kutip ganda (""). Coba buka website di Tab Samaran (Incognito/Private) untuk membersihkan cache lama.'
      );
    }
    if (error?.code === 'auth/network-request-failed') {
      throw new Error('Gagal terhubung ke Firebase. Periksa koneksi internet Anda.');
    }
    throw new Error(error?.message || 'Gagal masuk dengan Google.');
  }
}

/**
 * Sign out user
 */
export async function signOutUser(): Promise<void> {
  await signOut(auth);
}

/**
 * Safe Set Union helper
 */
function unionArrays<T>(a: T[] = [], b: T[] = []): T[] {
  return Array.from(new Set([...(a || []), ...(b || [])]));
}

/**
 * Level weight comparator (N3 > N4 > N5)
 */
function getLevelWeight(level: string): number {
  if (level === 'N3') return 3;
  if (level === 'N4') return 2;
  return 1;
}

/**
 * Pure merge helper for two UserProgress objects (offline/local + cloud).
 * Exported for deterministic automated testing as well as Firestore merge/sync.
 */
export function mergeUserProgress(
  localProgress: UserProgress,
  remoteProgress: Partial<UserProgress> | null | undefined
): UserProgress {
  const remote = remoteProgress || {};
  const today = getLocalDateKey(new Date());

  const mergedActivityLog = mergeDailyActivityLogs(
    localProgress.dailyActivityLog,
    remote.dailyActivityLog
  );
  const mergedStats = computeActivityStats(mergedActivityLog, new Date());

  const masteredVocab = unionArrays(localProgress.masteredVocab, remote.masteredVocab);
  const masteredKanji = unionArrays(localProgress.masteredKanji, remote.masteredKanji);
  const completedGrammar = unionArrays(localProgress.completedGrammar, remote.completedGrammar);

  const hiraganaQuizPassed = Boolean(
    localProgress.hiraganaQuizPassed || remote.hiraganaQuizPassed
  );
  const katakanaQuizPassed = Boolean(
    localProgress.katakanaQuizPassed || remote.katakanaQuizPassed
  );
  const kanaCompletion = resolveKanaCompletion({
    hiraganaQuizPassed,
    katakanaQuizPassed,
    masteredKanji,
    masteredVocab,
  });

  // Merge dailyMissions on the same local date
  const localDm = localProgress.dailyMissions?.date === today ? localProgress.dailyMissions : null;
  const remoteDm = remote.dailyMissions?.date === today ? remote.dailyMissions : null;
  const mergedMissions = {
    date: today,
    listenCount: Math.max(localDm?.listenCount || 0, remoteDm?.listenCount || 0),
    speakCount: Math.max(localDm?.speakCount || 0, remoteDm?.speakCount || 0),
    quizCount: Math.max(localDm?.quizCount || 0, remoteDm?.quizCount || 0),
    countedEventKeys: unionArrays(
      localDm?.countedEventKeys || [],
      remoteDm?.countedEventKeys || []
    ),
  };

  // Pick newest lastPracticeActivity by updatedAt
  const localLast = localProgress.lastPracticeActivity;
  const remoteLast = remote.lastPracticeActivity;
  const mergedLastPractice =
    localLast && remoteLast
      ? new Date(localLast.updatedAt).getTime() >= new Date(remoteLast.updatedAt).getTime()
        ? localLast
        : remoteLast
      : localLast || remoteLast;

  const localStatsToday =
    localProgress.dailyTodayStats?.date === today ? localProgress.dailyTodayStats : null;
  const remoteStatsToday =
    remote.dailyTodayStats?.date === today ? remote.dailyTodayStats : null;

  return {
    userLevel:
      getLevelWeight(localProgress.userLevel) >= getLevelWeight(remote.userLevel || 'N5')
        ? localProgress.userLevel
        : remote.userLevel || 'N5',
    streakDays: mergedStats.currentStreak,
    lastActiveDate:
      (localProgress.lastActiveDate || '') > (remote.lastActiveDate || '')
        ? localProgress.lastActiveDate
        : remote.lastActiveDate || localProgress.lastActiveDate || today,
    totalStudyMinutes: Math.max(
      localProgress.totalStudyMinutes || 0,
      remote.totalStudyMinutes || 0
    ),
    completedLessons: [],
    dailyActivityLog: mergedActivityLog,
    hiraganaQuizPassed,
    katakanaQuizPassed,
    hiraganaCompleted: kanaCompletion.hiraganaCompleted,
    katakanaCompleted: kanaCompletion.katakanaCompleted,
    ...(mergedLastPractice ? { lastPracticeActivity: mergedLastPractice } : {}),
    dailyMissions: mergedMissions,
    situasiProgress: (() => {
      const merged: Record<string, any> = {};
      const localMap = localProgress.situasiProgress || {};
      const remoteMap = remote.situasiProgress || {};
      const keys = new Set([...Object.keys(remoteMap), ...Object.keys(localMap)]);
      keys.forEach((key) => {
        const l = localMap[key];
        const r = remoteMap[key];
        merged[key] = {
          dialogueRead: Boolean(l?.dialogueRead || r?.dialogueRead),
          quizCompleted: Boolean(l?.quizCompleted || r?.quizCompleted),
          ...(typeof l?.quizScore === 'number' || typeof r?.quizScore === 'number'
            ? { quizScore: Math.max(l?.quizScore ?? 0, r?.quizScore ?? 0) }
            : {}),
          ...(l?.completedAt || r?.completedAt
            ? { completedAt: l?.completedAt || r?.completedAt }
            : {}),
        };
      });
      return merged;
    })(),
    masteredVocab,
    masteredKanji,
    completedGrammar,
    bookmarkedVocab: unionArrays(localProgress.bookmarkedVocab, remote.bookmarkedVocab),
    bookmarkedKanji: unionArrays(localProgress.bookmarkedKanji, remote.bookmarkedKanji),
    bookmarkedGrammar: unionArrays(localProgress.bookmarkedGrammar, remote.bookmarkedGrammar),
    visitedStudyModules: unionArrays(
      localProgress.visitedStudyModules,
      (remote.visitedStudyModules || []).map((m: any) => (m === 'lessons' ? 'situasi' : m))
    ),
    ...(localProgress.lastStudiedModule || remote.lastStudiedModule
      ? {
          lastStudiedModule: (() => {
            const rawLast = (localProgress.lastStudiedModule ||
              remote.lastStudiedModule) as string;
            return (rawLast === 'lessons' ? 'situasi' : rawLast) as any;
          })(),
        }
      : {}),
    dailyGoal: {
      ...(remote.dailyGoal || localProgress.dailyGoal),
    },
    dailyTodayStats: {
      date: today,
      vocabLearned: Math.max(localStatsToday?.vocabLearned || 0, remoteStatsToday?.vocabLearned || 0),
      grammarLearned: Math.max(
        localStatsToday?.grammarLearned || 0,
        remoteStatsToday?.grammarLearned || 0
      ),
      minutesSpent: Math.max(
        localStatsToday?.minutesSpent || 0,
        remoteStatsToday?.minutesSpent || 0
      ),
      quizzesCompleted: Math.max(
        localStatsToday?.quizzesCompleted || 0,
        remoteStatsToday?.quizzesCompleted || 0
      ),
      shadowingDone: Boolean(localStatsToday?.shadowingDone || remoteStatsToday?.shadowingDone),
    },
    jlptTestHistory: (() => {
      const historyMap = new Map<string, any>();
      (remote.jlptTestHistory || []).forEach((t: any) => historyMap.set(t.id, t));
      (localProgress.jlptTestHistory || []).forEach((t: any) => historyMap.set(t.id, t));
      return Array.from(historyMap.values()).sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
    })(),
    dailyRoutineLog: (() => {
      const logMap = new Map<string, any>();
      (remote.dailyRoutineLog || []).forEach((l: any) => logMap.set(l.date, l));
      (localProgress.dailyRoutineLog || []).forEach((l: any) => logMap.set(l.date, l));
      return Array.from(logMap.values());
    })(),
  };
}

/**
 * Migrate or Merge guest progress with cloud Firestore on user login
 */
export async function migrateOrMergeProgress(
  user: User,
  localProgress: UserProgress
): Promise<{ progress: UserProgress; isFirstTimeMigration: boolean }> {
  const userDocRef = doc(db, 'users', user.uid);
  const path = `users/${user.uid}`;

  try {
    const snapshot = await getDoc(userDocRef);

    if (!snapshot.exists()) {
      // First-time login: Upload entire local guest progress to cloud
      const cloudPayload = {
        profile: {
          uid: user.uid,
          email: user.email || '',
          displayName: user.displayName || 'Pembelajar Bahasa Jepang',
          photoURL: user.photoURL || '',
          createdAt: serverTimestamp(),
          lastLoginAt: serverTimestamp(),
        },
        progress: localProgress,
        updatedAt: serverTimestamp(),
      };

      await setDoc(userDocRef, cloudPayload, { merge: true });
      return { progress: localProgress, isFirstTimeMigration: true };
    }

    // Cloud document already exists: Intelligently merge guest and cloud progress
    const cloudData = snapshot.data();
    const remoteProgress = (cloudData?.progress || {}) as Partial<UserProgress>;
    const mergedProgress = mergeUserProgress(localProgress, remoteProgress);

    // Update cloud with merged state
    await setDoc(
      userDocRef,
      {
        profile: {
          uid: user.uid,
          email: user.email || '',
          displayName: user.displayName || 'Pembelajar Bahasa Jepang',
          photoURL: user.photoURL || '',
          lastLoginAt: serverTimestamp(),
        },
        progress: mergedProgress,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );

    return { progress: mergedProgress, isFirstTimeMigration: false };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
    return { progress: localProgress, isFirstTimeMigration: false };
  }
}

// Debounce timer for saving progress to prevent high Firestore write frequency
let saveTimeout: any = null;

/**
 * Immediately flush progress to Firestore (used on online / pagehide / visibilitychange).
 */
export async function flushProgressToCloudNow(
  uid: string,
  progress: UserProgress
): Promise<boolean> {
  if (!uid) return false;
  if (saveTimeout) {
    clearTimeout(saveTimeout);
    saveTimeout = null;
  }
  try {
    const userDocRef = doc(db, 'users', uid);
    await setDoc(
      userDocRef,
      {
        progress,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    return true;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `users/${uid}`);
    return false;
  }
}

/**
 * Save user progress to Firestore (debounced for optimal performance)
 */
export function saveProgressToCloud(
  uid: string,
  progress: UserProgress,
  onSynced?: () => void
): void {
  if (!uid) return;

  if (saveTimeout) {
    clearTimeout(saveTimeout);
  }

  saveTimeout = setTimeout(async () => {
    saveTimeout = null;
    try {
      const userDocRef = doc(db, 'users', uid);
      await setDoc(
        userDocRef,
        {
          progress,
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
      onSynced?.();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${uid}`);
    }
  }, 1200);
}

/**
 * Real-time listener for remote multi-device sync
 */
export function subscribeToRemoteProgress(
  uid: string,
  onRemoteChange: (progress: UserProgress) => void
): () => void {
  if (!uid) return () => {};

  const userDocRef = doc(db, 'users', uid);

  return onSnapshot(
    userDocRef,
    (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data && data.progress) {
          onRemoteChange(data.progress as UserProgress);
        }
      }
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, `users/${uid}`);
    }
  );
}
