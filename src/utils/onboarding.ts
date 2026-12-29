/**
 * Onboarding preferences & flag store.
 * Flag key: `km_onboarding_done`
 * Preferences key: `km_onboarding_prefs`
 */

import { JLPTLevel } from '../types';

export const STORAGE_KEY_ONBOARDING_DONE = 'km_onboarding_done';
export const STORAGE_KEY_ONBOARDING_PREFS = 'km_onboarding_prefs';

export type OnboardingLevel = 'beginner' | 'kana_ready' | 'N4' | 'N3';
export type OnboardingGoal = 'jlpt' | 'work_kaigo' | 'hobby_travel';

export interface OnboardingPreferences {
  level: OnboardingLevel;
  goal: OnboardingGoal;
  targetLevel: JLPTLevel;
  defaultFilterLevel: 'ALL' | JLPTLevel;
  completedAt: string;
  skipped?: boolean;
}

export const DEFAULT_ONBOARDING_PREFS: OnboardingPreferences = {
  level: 'kana_ready',
  goal: 'jlpt',
  targetLevel: 'N5',
  defaultFilterLevel: 'N5',
  completedAt: '',
  skipped: true,
};

export function isOnboardingDone(): boolean {
  try {
    if (typeof localStorage === 'undefined') return true;
    return localStorage.getItem(STORAGE_KEY_ONBOARDING_DONE) === 'true';
  } catch {
    return true;
  }
}

export function getOnboardingPrefs(): OnboardingPreferences | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(STORAGE_KEY_ONBOARDING_PREFS);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<OnboardingPreferences>;
    if (!parsed || typeof parsed !== 'object') return null;

    const level: OnboardingLevel =
      parsed.level === 'beginner' ||
      parsed.level === 'kana_ready' ||
      parsed.level === 'N4' ||
      parsed.level === 'N3'
        ? parsed.level
        : 'kana_ready';

    const goal: OnboardingGoal =
      parsed.goal === 'jlpt' ||
      parsed.goal === 'work_kaigo' ||
      parsed.goal === 'hobby_travel'
        ? parsed.goal
        : 'jlpt';

    const targetLevel: JLPTLevel =
      parsed.targetLevel === 'N5' ||
      parsed.targetLevel === 'N4' ||
      parsed.targetLevel === 'N3'
        ? parsed.targetLevel
        : level === 'N3'
        ? 'N3'
        : level === 'N4'
        ? 'N4'
        : 'N5';

    const defaultFilterLevel: 'ALL' | JLPTLevel =
      parsed.defaultFilterLevel === 'N5' ||
      parsed.defaultFilterLevel === 'N4' ||
      parsed.defaultFilterLevel === 'N3' ||
      parsed.defaultFilterLevel === 'ALL'
        ? parsed.defaultFilterLevel
        : level === 'N4' || level === 'N3'
        ? level
        : 'N5';

    return {
      level,
      goal,
      targetLevel,
      defaultFilterLevel,
      completedAt: typeof parsed.completedAt === 'string' ? parsed.completedAt : '',
      ...(parsed.skipped ? { skipped: true } : {}),
    };
  } catch {
    return null;
  }
}

export function saveOnboardingPrefs(prefs: OnboardingPreferences): OnboardingPreferences {
  const clean: OnboardingPreferences = {
    ...prefs,
    completedAt: prefs.completedAt || new Date().toISOString(),
  };
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY_ONBOARDING_PREFS, JSON.stringify(clean));
      localStorage.setItem(STORAGE_KEY_ONBOARDING_DONE, 'true');
    }
  } catch (e) {
    console.warn('Failed to save onboarding preferences', e);
  }
  return clean;
}

export function skipOnboarding(): OnboardingPreferences {
  return saveOnboardingPrefs({
    ...DEFAULT_ONBOARDING_PREFS,
    completedAt: new Date().toISOString(),
    skipped: true,
  });
}
