/**
 * Single Source of Truth for Kanji Michi Navigation Menus
 * Shared across the desktop Sidebar, mobile Bottom Navigation Bar,
 * and the mobile Belajar / Praktik Hub pages.
 */

import {
  Languages,
  FileCode2,
  BookA,
  BookOpen,
  Library,
  GraduationCap,
  Headphones,
  Mic,
  Award,
  Layers,
  type LucideIcon,
} from 'lucide-react';
import { PageId } from '../types';

export type MenuGroupId = 'belajar' | 'praktik' | 'evaluasi';

export interface MenuItemConfig {
  id: PageId;
  group: MenuGroupId;
  label: string;
  subtitle: string;
  icon: LucideIcon;
  path: string;
  meta?: string;
}

export interface MenuGroupConfig {
  key: MenuGroupId;
  title: string;
  items: MenuItemConfig[];
}

export const MENU_ITEMS: MenuItemConfig[] = [
  // BELAJAR (6 materi belajar)
  {
    id: 'hiragana',
    group: 'belajar',
    label: 'Hiragana',
    subtitle: 'Aksara Dasar (あ-ん)',
    icon: Languages,
    path: '#hiragana',
  },
  {
    id: 'katakana',
    group: 'belajar',
    label: 'Katakana',
    subtitle: 'Kata Serapan (ア-ン)',
    icon: FileCode2,
    path: '#katakana',
  },
  {
    id: 'kanji',
    group: 'belajar',
    label: 'Kanji (N5–N3)',
    subtitle: '600 Aksara & Audio',
    icon: BookA,
    path: '#kanji',
    meta: '200/Lvl',
  },
  {
    id: 'vocabulary',
    group: 'belajar',
    label: 'Kosakata (Kotoba)',
    subtitle: 'Tema Kerja & Hidup',
    icon: BookOpen,
    path: '#vocabulary',
  },
  {
    id: 'grammar',
    group: 'belajar',
    label: 'Tata Bahasa (Bunpou)',
    subtitle: 'Pola Minna & N5-N3',
    icon: Library,
    path: '#grammar',
  },
  {
    id: 'lessons',
    group: 'belajar',
    label: 'Pelajaran (Kurikulum)',
    subtitle: 'Minna & Irodori Can-Do',
    icon: GraduationCap,
    path: '#lessons',
  },

  // PRAKTIK (2 menu praktik)
  {
    id: 'listening',
    group: 'praktik',
    label: 'Menyimak (Choukai)',
    subtitle: 'Audio & Shadowing',
    icon: Headphones,
    path: '#listening',
  },
  {
    id: 'speaking',
    group: 'praktik',
    label: 'Latihan Berbicara (Kaiwa)',
    subtitle: 'Rekam Suara & Koreksi',
    icon: Mic,
    path: '#speaking',
  },

  // EVALUASI (Latihan JLPT & Flashcards SRS)
  {
    id: 'jlpt',
    group: 'evaluasi',
    label: 'Latihan JLPT',
    subtitle: 'Simulasi N5, N4, N3',
    icon: Award,
    path: '#jlpt',
  },
  {
    id: 'flashcards',
    group: 'evaluasi',
    label: 'Flashcards (SRS)',
    subtitle: 'Spaced Repetition',
    icon: Layers,
    path: '#flashcards',
  },
];

export const BELAJAR_MENU_ITEMS = MENU_ITEMS.filter((item) => item.group === 'belajar');
export const PRAKTIK_MENU_ITEMS = MENU_ITEMS.filter((item) => item.group === 'praktik');
export const EVALUASI_MENU_ITEMS = MENU_ITEMS.filter((item) => item.group === 'evaluasi');

export const MENU_GROUPS: MenuGroupConfig[] = [
  { key: 'belajar', title: 'BELAJAR', items: BELAJAR_MENU_ITEMS },
  { key: 'praktik', title: 'PRAKTIK', items: PRAKTIK_MENU_ITEMS },
  { key: 'evaluasi', title: 'EVALUASI', items: EVALUASI_MENU_ITEMS },
];

export const BELAJAR_PAGE_IDS: PageId[] = [
  'belajar',
  ...BELAJAR_MENU_ITEMS.map((item) => item.id),
];

export const PRAKTIK_PAGE_IDS: PageId[] = [
  'praktik',
  ...PRAKTIK_MENU_ITEMS.map((item) => item.id),
  ...EVALUASI_MENU_ITEMS.map((item) => item.id),
];

export const PROFIL_PAGE_IDS: PageId[] = ['settings', 'about'];
