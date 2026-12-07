/**
 * Curated Vocabulary (Kotoba) Database for Kanji Michi
 * Complete collection containing 1,020+ items spanning:
 * - Essential Daily Japanese (JLPT N5–N3)
 * - Practical Living & Travel in Japan (Food, Transportation, Shopping)
 * - Workplace Culture & Hou-Ren-So (Office, Factory, Kenshuusei)
 * - Tokutei Ginou Kaigo (Caregiver elderly care terminology)
 * - Healthcare & Medical (Clinics, Symptoms, Hokensho)
 * - Japanese Manners & Culture
 */

import { VocabItem } from '../types';
import { KOTOBA_VOCAB_PART1 } from './vocabulary/kotobaPart1.ts';
import { KOTOBA_VOCAB_PART2 } from './vocabulary/kotobaPart2.ts';
import { KOTOBA_VOCAB_PART3 } from './vocabulary/kotobaPart3.ts';
import { WORKPLACE_AND_KAIGO_VOCAB } from './vocabulary/workplaceAndKaigo.ts';

// Merged master list guaranteeing over 1,000 verified vocabulary words
export const VOCABULARY_DATA: VocabItem[] = [
  ...KOTOBA_VOCAB_PART1,
  ...KOTOBA_VOCAB_PART2,
  ...KOTOBA_VOCAB_PART3,
  ...WORKPLACE_AND_KAIGO_VOCAB,
];
