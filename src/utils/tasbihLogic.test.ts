import test from 'node:test';
import assert from 'node:assert/strict';
import { CURATED_DHIKRS, DHIKR_CATEGORIES, TARGET_OPTIONS } from '../data/dhikrLibrary';
import { DhikrChallenge, DhikrProgressEntry } from '../types/dhikr';
import {
  addChallengeProgress,
  computeChallengeMetrics,
  computeProgressRatio,
  filterDhikrs,
  formatDateKey,
  getCategoryBreakdown,
  getDhikrProgress,
  getLast7DaysSummary,
  incrementTasbihCounter,
  recordCompletedDhikrToday,
  recordDailyIncrement,
  validateCustomAbjadTarget,
} from './tasbihLogic';

test('database contains all 56 verified items across exact 6 category counts', () => {
  assert.equal(CURATED_DHIKRS.length, 56);
  assert.equal(DHIKR_CATEGORIES.length, 6);

  const ids = new Set(CURATED_DHIKRS.map((d) => d.id));
  assert.equal(ids.size, 56);

  const counts = CURATED_DHIKRS.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] ?? 0) + 1;
    return acc;
  }, {});

  assert.equal(counts.salovotlar, 8);
  assert.equal(counts.rizq_boylik, 10);
  assert.equal(counts.istigfor, 8);
  assert.equal(counts.anbiyolar, 8);
  assert.equal(counts.sahobalar, 10);
  assert.equal(counts.asmoul_husno, 12);

  CURATED_DHIKRS.forEach((item, idx) => {
    assert.equal(item.number, idx + 1);
    assert.ok(item.arabic.trim().length > 0, `Item ${item.id} missing arabic`);
    assert.ok(
      item.transliteration.trim().length > 0,
      `Item ${item.id} missing transliteration`
    );
    assert.ok(item.meaning.trim().length > 0, `Item ${item.id} missing meaning`);
    assert.ok(item.source.trim().length > 0, `Item ${item.id} missing source`);
    assert.ok(
      item.target === 33 || item.target === 100,
      `Item ${item.id} invalid target`
    );
  });
});

test('TARGET_OPTIONS exposes exact 7, 11, 21, 33, 100, 1000, and unlimited presets', () => {
  assert.deepEqual(
    TARGET_OPTIONS.map((t) => t.value),
    [7, 11, 21, 33, 100, 1000, null]
  );
});

test('incrementTasbihCounter increments up to custom or preset target and restarts cleanly', () => {
  const step1 = incrementTasbihCounter(0, 33, 0);
  assert.deepEqual(step1, {
    nextCount: 1,
    nextCycles: 0,
    cycleCompleted: false,
  });

  const step33 = incrementTasbihCounter(32, 33, 0);
  assert.deepEqual(step33, {
    nextCount: 33,
    nextCycles: 1,
    cycleCompleted: true,
  });

  const stepRestart = incrementTasbihCounter(33, 33, 1);
  assert.deepEqual(stepRestart, {
    nextCount: 1,
    nextCycles: 1,
    cycleCompleted: false,
  });

  const customAbjadDone = incrementTasbihCounter(312, 313, 0);
  assert.deepEqual(customAbjadDone, {
    nextCount: 313,
    nextCycles: 1,
    cycleCompleted: true,
  });
});

test('incrementTasbihCounter handles unlimited target (null)', () => {
  const step = incrementTasbihCounter(99, null, 2);
  assert.deepEqual(step, {
    nextCount: 100,
    nextCycles: 2,
    cycleCompleted: false,
  });
});

test('validateCustomAbjadTarget validates integer bounds 1..100000', () => {
  assert.equal(validateCustomAbjadTarget('313'), 313);
  assert.equal(validateCustomAbjadTarget(' 4444 '), 4444);
  assert.equal(validateCustomAbjadTarget('1'), 1);
  assert.equal(validateCustomAbjadTarget('100000'), 100000);
  assert.equal(validateCustomAbjadTarget('0'), null);
  assert.equal(validateCustomAbjadTarget('-5'), null);
  assert.equal(validateCustomAbjadTarget('100001'), null);
  assert.equal(validateCustomAbjadTarget('abc'), null);
});

test('getDhikrProgress remembers count, cycles, and target per dhikr item', () => {
  const d1 = CURATED_DHIKRS[0];
  const d2 = CURATED_DHIKRS[1];
  const map: Record<string, DhikrProgressEntry> = {
    [d1.id]: {
      count: 19,
      cycles: 2,
      targetCount: 313,
      lastUpdated: '2026-11-28T10:00:00Z',
    },
  };

  const p1 = getDhikrProgress(map, d1);
  assert.equal(p1.count, 19);
  assert.equal(p1.cycles, 2);
  assert.equal(p1.targetCount, 313);

  const p2 = getDhikrProgress(map, d2);
  assert.equal(p2.count, 0);
  assert.equal(p2.cycles, 0);
  assert.equal(p2.targetCount, d2.target);
});

test('computeProgressRatio returns bounded progress ratio', () => {
  assert.equal(computeProgressRatio(0, 100), 0);
  assert.equal(computeProgressRatio(50, 100), 0.5);
  assert.equal(computeProgressRatio(100, 100), 1);
  assert.equal(computeProgressRatio(33, null), 1);
  assert.equal(computeProgressRatio(34, null), 1 / 33);
});

test('filterDhikrs supports Latin, Cyrillic, Arabic, and category filtering', () => {
  const asmo = filterDhikrs(CURATED_DHIKRS, 'asmoul_husno', '');
  assert.equal(asmo.length, 12);

  const buxoriyLotin = filterDhikrs(CURATED_DHIKRS, 'all', 'buxoriy');
  assert.ok(buxoriyLotin.length >= 6);

  const buxoriyKirill = filterDhikrs(CURATED_DHIKRS, 'all', 'бухорий');
  assert.ok(buxoriyKirill.length >= 6);

  const arabicMatch = filterDhikrs(CURATED_DHIKRS, 'all', 'رَزَّاق');
  assert.ok(arabicMatch.some((d) => d.id === 'ya-razzoq'));
});

test('daily, weekly, and category statistics aggregate accurately', () => {
  const refDate = new Date(2026, 10, 28);
  const todayKey = formatDateKey(refDate);
  const yesterdayKey = formatDateKey(new Date(2026, 10, 27));

  let history = recordDailyIncrement({}, todayKey, 33, 1, 'salovotlar');
  history = recordDailyIncrement(history, todayKey, 10, 0, 'istigfor');
  history = recordDailyIncrement(history, yesterdayKey, 100, 1, 'istigfor');

  assert.equal(history[todayKey].count, 43);
  assert.equal(history[todayKey].goals, 1);

  const last7 = getLast7DaysSummary(history, refDate);
  assert.equal(last7.length, 7);
  assert.equal(last7[6].dateKey, todayKey);
  assert.equal(last7[6].count, 43);
  assert.equal(last7[6].isToday, true);
  assert.equal(last7[5].count, 100);

  const breakdown = getCategoryBreakdown(history);
  assert.equal(breakdown.salovotlar, 33);
  assert.equal(breakdown.istigfor, 110);

  let completed = recordCompletedDhikrToday({}, todayKey, 'salovoti-ibrohimiya');
  completed = recordCompletedDhikrToday(completed, todayKey, 'salovoti-ibrohimiya');
  completed = recordCompletedDhikrToday(completed, todayKey, 'ya-razzoq');
  assert.deepEqual(completed[todayKey], ['salovoti-ibrohimiya', 'ya-razzoq']);
});

test('challenge progress and daily target pace math works for 10-day 70K istigfor', () => {
  const startKey = formatDateKey(new Date(2026, 10, 28));
  let ch: DhikrChallenge = {
    id: 'ch-1',
    title: "10 kunda 70 000 Istig'for",
    dhikrId: 'rizq-ochuvchi-istigfor',
    targetTotal: 70000,
    completedTotal: 0,
    durationDays: 10,
    startDateKey: startKey,
    dailyLog: {},
    isCompleted: false,
  };

  ch = addChallengeProgress(ch, 100, startKey);
  assert.equal(ch.completedTotal, 100);
  assert.equal(ch.isCompleted, false);

  const metrics = computeChallengeMetrics(ch, new Date(2026, 10, 28));
  assert.equal(metrics.remainingTotal, 69900);
  assert.equal(metrics.daysElapsed, 1);
  assert.equal(metrics.daysRemaining, 10);
  assert.equal(metrics.dailyTargetPace, 6990);
  assert.equal(metrics.todayCount, 100);
});
