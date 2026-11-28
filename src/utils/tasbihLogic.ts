import {
  ChallengeMetrics,
  DailyHistoryMap,
  DaySummary,
  DhikrCategoryId,
  DhikrChallenge,
  DhikrItem,
  DhikrProgressEntry,
  TargetCount,
} from '../types/dhikr';
import { toUzbekCyrillic } from './uzbekScript';

export const STORAGE_KEY = 'zikr_baraka_state_v3';

export function formatDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseDateKey(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export interface IncrementResult {
  nextCount: number;
  nextCycles: number;
  cycleCompleted: boolean;
}

export function incrementTasbihCounter(
  currentCount: number,
  targetCount: TargetCount,
  currentCycles: number
): IncrementResult {
  if (targetCount === null) {
    return {
      nextCount: currentCount + 1,
      nextCycles: currentCycles,
      cycleCompleted: false,
    };
  }

  const baseCount = currentCount >= targetCount ? 0 : currentCount;
  const nextCount = baseCount + 1;

  if (nextCount >= targetCount) {
    return {
      nextCount: targetCount,
      nextCycles: currentCycles + 1,
      cycleCompleted: true,
    };
  }

  return {
    nextCount,
    nextCycles: currentCycles,
    cycleCompleted: false,
  };
}

export function computeProgressRatio(
  currentCount: number,
  targetCount: TargetCount
): number {
  if (targetCount === null || targetCount <= 0) {
    const mod = currentCount % 33;
    if (currentCount > 0 && mod === 0) return 1;
    return mod / 33;
  }
  return Math.min(1, Math.max(0, currentCount / targetCount));
}

export function getDhikrProgress(
  progressMap: Record<string, DhikrProgressEntry>,
  dhikr: DhikrItem
): DhikrProgressEntry {
  return (
    progressMap[dhikr.id] ?? {
      count: 0,
      cycles: 0,
      targetCount: dhikr.target,
      lastUpdated: '',
    }
  );
}

export function filterDhikrs(
  items: DhikrItem[],
  category: DhikrCategoryId | 'all',
  searchQuery: string
): DhikrItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return items.filter((item) => {
    if (category !== 'all' && item.category !== category) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const latinText = [
      String(item.number),
      item.title,
      item.transliteration,
      item.meaning,
      item.source,
      item.arabic,
    ].join(' ');

    const cyrillicText = toUzbekCyrillic(latinText);
    const haystack = `${latinText} ${cyrillicText}`.toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function recordDailyIncrement(
  history: DailyHistoryMap,
  dateKey: string,
  countDelta: number,
  goalDelta: number,
  category?: DhikrCategoryId
): DailyHistoryMap {
  const existing = history[dateKey] ?? { count: 0, goals: 0, byCategory: {} };
  const nextByCat = { ...(existing.byCategory ?? {}) };
  if (category) {
    nextByCat[category] = (nextByCat[category] ?? 0) + countDelta;
  }

  return {
    ...history,
    [dateKey]: {
      count: existing.count + countDelta,
      goals: existing.goals + goalDelta,
      byCategory: nextByCat,
    },
  };
}

export function recordCompletedDhikrToday(
  completedByDate: Record<string, string[]>,
  dateKey: string,
  dhikrId: string
): Record<string, string[]> {
  const existing = completedByDate[dateKey] ?? [];
  if (existing.includes(dhikrId)) {
    return completedByDate;
  }
  return {
    ...completedByDate,
    [dateKey]: [...existing, dhikrId],
  };
}

const UZBEK_DAYS_SHORT = ['Ya', 'Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh'];

export function getLast7DaysSummary(
  history: DailyHistoryMap,
  referenceDate: Date = new Date()
): DaySummary[] {
  const todayKey = formatDateKey(referenceDate);
  const days: DaySummary[] = [];

  for (let offset = 6; offset >= 0; offset -= 1) {
    const d = new Date(referenceDate);
    d.setDate(referenceDate.getDate() - offset);
    const key = formatDateKey(d);
    const rec = history[key] ?? { count: 0, goals: 0 };
    days.push({
      dateKey: key,
      dayShort: UZBEK_DAYS_SHORT[d.getDay()],
      dayNumber: d.getDate(),
      count: rec.count,
      goals: rec.goals,
      isToday: key === todayKey,
    });
  }

  return days;
}

export function getCategoryBreakdown(
  history: DailyHistoryMap
): Partial<Record<DhikrCategoryId, number>> {
  const totals: Partial<Record<DhikrCategoryId, number>> = {};
  for (const record of Object.values(history)) {
    if (!record.byCategory) continue;
    for (const [cat, val] of Object.entries(record.byCategory)) {
      const k = cat as DhikrCategoryId;
      totals[k] = (totals[k] ?? 0) + (val ?? 0);
    }
  }
  return totals;
}

export function computeChallengeMetrics(
  challenge: DhikrChallenge,
  referenceDate: Date = new Date()
): ChallengeMetrics {
  const todayKey = formatDateKey(referenceDate);
  const start = parseDateKey(challenge.startDateKey);
  const ref = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );
  const diffDays = Math.max(
    0,
    Math.floor((ref.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
  );
  const daysElapsed = Math.min(challenge.durationDays, diffDays + 1);
  const daysRemaining = Math.max(1, challenge.durationDays - diffDays);
  const remainingTotal = Math.max(
    0,
    challenge.targetTotal - challenge.completedTotal
  );
  const percentComplete =
    challenge.targetTotal > 0
      ? Math.min(100, (challenge.completedTotal / challenge.targetTotal) * 100)
      : 0;
  const dailyTargetPace =
    remainingTotal === 0 ? 0 : Math.ceil(remainingTotal / daysRemaining);
  const todayCount = challenge.dailyLog[todayKey] ?? 0;

  return {
    remainingTotal,
    percentComplete,
    daysElapsed,
    daysRemaining,
    dailyTargetPace,
    todayCount,
  };
}

export function addChallengeProgress(
  challenge: DhikrChallenge,
  amount: number,
  dateKey: string
): DhikrChallenge {
  const safeAmount = Math.max(0, Math.floor(amount));
  if (safeAmount === 0) return challenge;
  const nextCompleted = challenge.completedTotal + safeAmount;
  return {
    ...challenge,
    completedTotal: nextCompleted,
    dailyLog: {
      ...challenge.dailyLog,
      [dateKey]: (challenge.dailyLog[dateKey] ?? 0) + safeAmount,
    },
    isCompleted: nextCompleted >= challenge.targetTotal,
  };
}

export function validateCustomAbjadTarget(rawValue: string): number | null {
  const parsed = parseInt(rawValue.trim(), 10);
  if (Number.isNaN(parsed) || parsed < 1 || parsed > 100000) {
    return null;
  }
  return parsed;
}
