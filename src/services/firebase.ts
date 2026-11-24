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
import { UserProgress, FlashcardItem } from '../types';

function resolveApiKey(): string {
  const envVal = import.meta.env.VITE_FIREBASE_API_KEY;
  if (typeof envVal === 'string') {
    const cleaned = envVal.trim().replace(/^["']|["']$/g, '');
    if (cleaned.startsWith('AIzaSy') && !cleaned.includes('MY_')) {
      return cleaned;
    }
  }
  return 'AIzaSyBqVW4jIaR0B6ouA8QCODR58Ba39jWCcuc';
}

function resolveProjectId(): string {
  const envVal = import.meta.env.VITE_FIREBASE_PROJECT_ID;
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
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim().replace(/^["']|["']$/g, '') || `${resolvedProjectId}.firebaseapp.com`,
  projectId: resolvedProjectId,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim().replace(/^["']|["']$/g, '') || `${resolvedProjectId}.firebasestorage.app`,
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

    const mergedProgress: UserProgress = {
      userLevel:
        getLevelWeight(localProgress.userLevel) >= getLevelWeight(remoteProgress.userLevel || 'N5')
          ? localProgress.userLevel
          : remoteProgress.userLevel || 'N5',
      streakDays: Math.max(localProgress.streakDays || 0, remoteProgress.streakDays || 0),
      lastActiveDate:
        (localProgress.lastActiveDate || '') > (remoteProgress.lastActiveDate || '')
          ? localProgress.lastActiveDate
          : remoteProgress.lastActiveDate || localProgress.lastActiveDate,
      totalStudyMinutes: Math.max(
        localProgress.totalStudyMinutes || 0,
        remoteProgress.totalStudyMinutes || 0
      ),
      completedLessons: unionArrays(localProgress.completedLessons, remoteProgress.completedLessons),
      masteredVocab: unionArrays(localProgress.masteredVocab, remoteProgress.masteredVocab),
      masteredKanji: unionArrays(localProgress.masteredKanji, remoteProgress.masteredKanji),
      completedGrammar: unionArrays(localProgress.completedGrammar, remoteProgress.completedGrammar),
      bookmarkedVocab: unionArrays(localProgress.bookmarkedVocab, remoteProgress.bookmarkedVocab),
      bookmarkedKanji: unionArrays(localProgress.bookmarkedKanji, remoteProgress.bookmarkedKanji),
      bookmarkedGrammar: unionArrays(
        localProgress.bookmarkedGrammar,
        remoteProgress.bookmarkedGrammar
      ),
      dailyGoal: {
        ...(remoteProgress.dailyGoal || localProgress.dailyGoal),
      },
      dailyTodayStats: {
        date: localProgress.dailyTodayStats?.date || new Date().toISOString().split('T')[0],
        vocabLearned: Math.max(
          localProgress.dailyTodayStats?.vocabLearned || 0,
          remoteProgress.dailyTodayStats?.vocabLearned || 0
        ),
        grammarLearned: Math.max(
          localProgress.dailyTodayStats?.grammarLearned || 0,
          remoteProgress.dailyTodayStats?.grammarLearned || 0
        ),
        minutesSpent: Math.max(
          localProgress.dailyTodayStats?.minutesSpent || 0,
          remoteProgress.dailyTodayStats?.minutesSpent || 0
        ),
        quizzesCompleted: Math.max(
          localProgress.dailyTodayStats?.quizzesCompleted || 0,
          remoteProgress.dailyTodayStats?.quizzesCompleted || 0
        ),
        shadowingDone: Boolean(
          localProgress.dailyTodayStats?.shadowingDone ||
            remoteProgress.dailyTodayStats?.shadowingDone
        ),
      },
      // Deduplicate JLPT test history by ID
      jlptTestHistory: (() => {
        const historyMap = new Map<string, any>();
        (remoteProgress.jlptTestHistory || []).forEach((t: any) => historyMap.set(t.id, t));
        (localProgress.jlptTestHistory || []).forEach((t: any) => historyMap.set(t.id, t));
        return Array.from(historyMap.values()).sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );
      })(),
      // Deduplicate daily routine log by date
      dailyRoutineLog: (() => {
        const logMap = new Map<string, any>();
        (remoteProgress.dailyRoutineLog || []).forEach((l: any) => logMap.set(l.date, l));
        (localProgress.dailyRoutineLog || []).forEach((l: any) => logMap.set(l.date, l));
        return Array.from(logMap.values());
      })(),
    };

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
 * Save user progress to Firestore (debounced for optimal performance)
 */
export function saveProgressToCloud(uid: string, progress: UserProgress): void {
  if (!uid) return;

  if (saveTimeout) {
    clearTimeout(saveTimeout);
  }

  saveTimeout = setTimeout(async () => {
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
