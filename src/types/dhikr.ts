import { UzbekScript } from '../utils/uzbekScript';

export type DhikrCategoryId =
  | 'salovotlar'
  | 'rizq_boylik'
  | 'istigfor'
  | 'anbiyolar'
  | 'sahobalar'
  | 'asmoul_husno';

export interface DhikrCategoryMeta {
  id: DhikrCategoryId;
  shortLabel: string;
  label: string;
}

export interface DhikrItem {
  id: string;
  number: number;
  category: DhikrCategoryId;
  title: string;
  arabic: string;
  transliteration: string;
  meaning: string;
  source: string;
  target: 33 | 100;
}

export type TargetCount = number | null; // null = Cheksiz (∞)

export interface DhikrProgressEntry {
  count: number;
  cycles: number;
  targetCount: TargetCount;
  lastUpdated: string;
}

export interface DailyDayRecord {
  count: number;
  goals: number;
  byCategory?: Partial<Record<DhikrCategoryId, number>>;
}

export type DailyHistoryMap = Record<string, DailyDayRecord>;

export interface DhikrChallenge {
  id: string;
  title: string;
  dhikrId: string;
  targetTotal: number;
  completedTotal: number;
  durationDays: number;
  startDateKey: string;
  dailyLog: Record<string, number>;
  isCompleted: boolean;
}

export type AppTab = 'tasbih' | 'challenges' | 'stats';

export interface TasbihPersistedState {
  activeDhikrId: string;
  progressByDhikrId: Record<string, DhikrProgressEntry>;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  theme: 'light' | 'dark';
  script: UzbekScript;
  history: DailyHistoryMap;
  completedByDate: Record<string, string[]>;
  challenges: DhikrChallenge[];
  activeChallengeId: string | null;
}

export interface DaySummary {
  dateKey: string;
  dayShort: string;
  dayNumber: number;
  count: number;
  goals: number;
  isToday: boolean;
}

export interface ChallengeMetrics {
  remainingTotal: number;
  percentComplete: number;
  daysElapsed: number;
  daysRemaining: number;
  dailyTargetPace: number;
  todayCount: number;
}
