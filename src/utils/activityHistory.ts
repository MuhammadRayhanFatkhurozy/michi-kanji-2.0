import { DailyActivityEntry } from '../types';

export type DailyActivityLogMap = Record<string, DailyActivityEntry>;

export type HeatmapIntensityLevel = 0 | 1 | 2 | 3 | 4;

export interface HeatmapDayCell {
  dateKey: string;
  formattedDate: string;
  cardsCount: number;
  studyMinutes: number;
  level: HeatmapIntensityLevel;
  isToday: boolean;
  isFuture: boolean;
  ariaLabel: string;
}

export interface HeatmapMonthLabel {
  colIndex: number;
  label: string;
}

export interface Heatmap13WeekResult {
  weeks: HeatmapDayCell[][]; // 13 columns, each with 7 rows (Mon -> Sun)
  monthLabels: HeatmapMonthLabel[];
}

export interface ActivityStats {
  todayKey: string;
  todayCards: number;
  todayMinutes: number;
  activeDays: number;
  currentStreak: number;
  longestStreak: number;
  hasAnyActivity: boolean;
}

const MONTH_SHORT_ID = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

const WEEKDAY_FULL_ID = [
  'Minggu',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
];

const DATE_KEY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseLocalDateKey(dateKey: string): Date | null {
  const match = DATE_KEY_PATTERN.exec(dateKey);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(year, month - 1, day);
  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return null;
  }
  return parsed;
}

export function addLocalDays(date: Date, deltaDays: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + deltaDays);
}

function diffLocalDays(earlier: Date, later: Date): number {
  const utcEarlier = Date.UTC(earlier.getFullYear(), earlier.getMonth(), earlier.getDate());
  const utcLater = Date.UTC(later.getFullYear(), later.getMonth(), later.getDate());
  return Math.round((utcLater - utcEarlier) / 86400000);
}

export function formatIndonesianDate(date: Date): string {
  const dayName = WEEKDAY_FULL_ID[date.getDay()];
  const monthName = MONTH_SHORT_ID[date.getMonth()];
  return `${dayName}, ${date.getDate()} ${monthName} ${date.getFullYear()}`;
}

export function getHeatmapIntensityLevel(cardsCount: number): HeatmapIntensityLevel {
  if (cardsCount <= 0) return 0;
  if (cardsCount <= 5) return 1;
  if (cardsCount <= 15) return 2;
  if (cardsCount <= 30) return 3;
  return 4;
}

export function sanitizeDailyActivityLog(raw: unknown): DailyActivityLogMap {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return {};
  }
  const clean: DailyActivityLogMap = {};
  for (const [key, val] of Object.entries(raw as Record<string, unknown>)) {
    if (!parseLocalDateKey(key)) continue;
    if (!val || typeof val !== 'object') continue;
    const rawEntry = val as Partial<DailyActivityEntry>;
    const cardsCount = Math.max(0, Math.round(Number(rawEntry.cardsCount) || 0));
    const studyMinutes = Math.max(0, Math.round(Number(rawEntry.studyMinutes) || 0));
    if (cardsCount > 0 || studyMinutes > 0) {
      clean[key] = { cardsCount, studyMinutes };
    }
  }
  return clean;
}

export function upsertDailyActivity(
  log: DailyActivityLogMap | undefined,
  dateKey: string,
  cardsDelta: number,
  minutesDelta: number
): DailyActivityLogMap {
  const next = { ...(log || {}) };
  const existing = next[dateKey] || { cardsCount: 0, studyMinutes: 0 };
  const nextCards = Math.max(0, existing.cardsCount + Math.max(0, Math.round(cardsDelta)));
  const nextMinutes = Math.max(0, existing.studyMinutes + Math.max(0, Math.round(minutesDelta)));
  if (nextCards > 0 || nextMinutes > 0) {
    next[dateKey] = {
      cardsCount: nextCards,
      studyMinutes: nextMinutes,
    };
  }
  return next;
}

export function mergeDailyActivityLogs(
  localLog: DailyActivityLogMap | undefined,
  remoteLog: DailyActivityLogMap | undefined
): DailyActivityLogMap {
  const cleanLocal = sanitizeDailyActivityLog(localLog);
  const cleanRemote = sanitizeDailyActivityLog(remoteLog);
  const merged: DailyActivityLogMap = {};
  const keys = new Set([...Object.keys(cleanRemote), ...Object.keys(cleanLocal)]);
  for (const key of keys) {
    const l = cleanLocal[key];
    const r = cleanRemote[key];
    merged[key] = {
      cardsCount: Math.max(l?.cardsCount || 0, r?.cardsCount || 0),
      studyMinutes: Math.max(l?.studyMinutes || 0, r?.studyMinutes || 0),
    };
  }
  return merged;
}

export function computeActivityStats(
  log: DailyActivityLogMap | undefined,
  today: Date = new Date()
): ActivityStats {
  const cleanLog = sanitizeDailyActivityLog(log);
  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const todayKey = getLocalDateKey(todayMidnight);
  const yesterdayKey = getLocalDateKey(addLocalDays(todayMidnight, -1));

  const activeDates: string[] = [];
  for (const [dateKey, entry] of Object.entries(cleanLog)) {
    const parsed = parseLocalDateKey(dateKey);
    if (!parsed) continue;
    if (parsed.getTime() > todayMidnight.getTime()) continue;
    if (entry.cardsCount > 0) {
      activeDates.push(dateKey);
    }
  }

  activeDates.sort();
  const activeSet = new Set(activeDates);
  const activeDays = activeDates.length;

  let currentStreak = 0;
  let cursor: Date | null = null;
  if (activeSet.has(todayKey)) {
    cursor = todayMidnight;
  } else if (activeSet.has(yesterdayKey)) {
    cursor = addLocalDays(todayMidnight, -1);
  }
  while (cursor && activeSet.has(getLocalDateKey(cursor))) {
    currentStreak += 1;
    cursor = addLocalDays(cursor, -1);
  }

  let longestStreak = 0;
  let run = 0;
  let prevDate: Date | null = null;
  for (const key of activeDates) {
    const currentDate = parseLocalDateKey(key);
    if (!currentDate) continue;
    if (prevDate && diffLocalDays(prevDate, currentDate) === 1) {
      run += 1;
    } else {
      run = 1;
    }
    if (run > longestStreak) {
      longestStreak = run;
    }
    prevDate = currentDate;
  }

  const todayEntry = cleanLog[todayKey];

  return {
    todayKey,
    todayCards: todayEntry?.cardsCount || 0,
    todayMinutes: todayEntry?.studyMinutes || 0,
    activeDays,
    currentStreak,
    longestStreak,
    hasAnyActivity: activeDays > 0,
  };
}

export function build13WeekHeatmap(
  log: DailyActivityLogMap | undefined,
  today: Date = new Date()
): Heatmap13WeekResult {
  const cleanLog = sanitizeDailyActivityLog(log);
  const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const todayKey = getLocalDateKey(todayMidnight);

  // Monday = 0, Tuesday = 1, ..., Sunday = 6
  const mondayOffset = (todayMidnight.getDay() + 6) % 7;
  const currentWeekMonday = addLocalDays(todayMidnight, -mondayOffset);
  const gridStartMonday = addLocalDays(currentWeekMonday, -12 * 7);

  const weeks: HeatmapDayCell[][] = [];
  const rawMonthCandidates: { colIndex: number; label: string; isStartOfMonth: boolean }[] = [];

  for (let col = 0; col < 13; col++) {
    const weekCells: HeatmapDayCell[] = [];
    let firstDayMonthCol: string | null = null;

    for (let row = 0; row < 7; row++) {
      const cellDate = addLocalDays(gridStartMonday, col * 7 + row);
      const dateKey = getLocalDateKey(cellDate);
      const isFuture = cellDate.getTime() > todayMidnight.getTime();
      const isToday = dateKey === todayKey;
      const entry = cleanLog[dateKey];
      const cardsCount = isFuture ? 0 : entry?.cardsCount || 0;
      const studyMinutes = isFuture ? 0 : entry?.studyMinutes || 0;
      const level = isFuture ? 0 : getHeatmapIntensityLevel(cardsCount);
      const formattedDate = formatIndonesianDate(cellDate);

      if (!isFuture && cellDate.getDate() === 1) {
        firstDayMonthCol = MONTH_SHORT_ID[cellDate.getMonth()];
      }

      const ariaLabel = isFuture
        ? `${formattedDate}: belum terjadi`
        : `${formattedDate}: ${cardsCount} kartu atau latihan, ${studyMinutes} menit belajar`;

      weekCells.push({
        dateKey,
        formattedDate,
        cardsCount,
        studyMinutes,
        level,
        isToday,
        isFuture,
        ariaLabel,
      });
    }

    weeks.push(weekCells);

    if (firstDayMonthCol) {
      rawMonthCandidates.push({
        colIndex: col,
        label: firstDayMonthCol,
        isStartOfMonth: true,
      });
    } else if (col === 0) {
      const mondayDate = addLocalDays(gridStartMonday, 0);
      rawMonthCandidates.push({
        colIndex: 0,
        label: MONTH_SHORT_ID[mondayDate.getMonth()],
        isStartOfMonth: false,
      });
    }
  }

  // Filter month labels so adjacent columns never overlap visually at 360px
  const monthLabels: HeatmapMonthLabel[] = [];
  for (const cand of rawMonthCandidates) {
    const prev = monthLabels[monthLabels.length - 1];
    if (prev && cand.colIndex - prev.colIndex < 2) {
      if (cand.isStartOfMonth && !prev.colIndex) {
        // Prefer the exact month start over col 0 prefix when col 1 starts a new month
        monthLabels[monthLabels.length - 1] = {
          colIndex: cand.colIndex,
          label: cand.label,
        };
      }
      continue;
    }
    monthLabels.push({ colIndex: cand.colIndex, label: cand.label });
  }

  return { weeks, monthLabels };
}
