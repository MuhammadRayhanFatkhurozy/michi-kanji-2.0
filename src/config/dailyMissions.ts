/**
 * Configurable Daily Missions for Tab Praktik ("Misi hari ini")
 * Targets are kept as configuration constants so they can be adjusted easily.
 */

import { PageId } from '../types';

export type DailyMissionId = 'listen_dialogue' | 'record_sentences' | 'quiz_questions';
export type DailyMissionEventType = 'listen' | 'speak' | 'quiz';

export interface DailyMissionConfig {
  id: DailyMissionId;
  eventType: DailyMissionEventType;
  title: string;
  target: number;
  unitLabel: string;
  targetPage: PageId;
  ariaLabel: string;
}

export const DAILY_MISSIONS_CONFIG: readonly DailyMissionConfig[] = [
  {
    id: 'listen_dialogue',
    eventType: 'listen',
    title: 'Dengar 1 dialog',
    target: 1,
    unitLabel: 'dialog',
    targetPage: 'listening',
    ariaLabel: 'Menuju latihan Choukai untuk mendengar 1 dialog',
  },
  {
    id: 'record_sentences',
    eventType: 'speak',
    title: 'Rekam 3 kalimat',
    target: 3,
    unitLabel: 'kalimat',
    targetPage: 'speaking',
    ariaLabel: 'Menuju latihan Kaiwa untuk merekam 3 kalimat',
  },
  {
    id: 'quiz_questions',
    eventType: 'quiz',
    title: 'Kuis 10 soal',
    target: 10,
    unitLabel: 'soal',
    targetPage: 'jlpt',
    ariaLabel: 'Menuju Simulasi JLPT atau kuis untuk menyelesaikan 10 soal',
  },
] as const;
