import React, { useMemo } from 'react';
import { Award, Calendar, CheckCircle2, Flame, Layers } from 'lucide-react';
import { DHIKR_CATEGORIES } from '../data/dhikrLibrary';
import { DailyHistoryMap } from '../types/dhikr';
import {
  formatDateKey,
  getCategoryBreakdown,
  getLast7DaysSummary,
} from '../utils/tasbihLogic';
import { formatUzbek, UzbekScript } from '../utils/uzbekScript';

interface StatsViewProps {
  history: DailyHistoryMap;
  completedByDate: Record<string, string[]>;
  script: UzbekScript;
}

export const StatsView: React.FC<StatsViewProps> = ({
  history,
  completedByDate,
  script,
}) => {
  const t = (text: string) => formatUzbek(text, script);

  const todayKey = formatDateKey(new Date());
  const todayCount = history[todayKey]?.count ?? 0;
  const todayGoals = history[todayKey]?.goals ?? 0;
  const todayCompletedItems = (completedByDate[todayKey] ?? []).length;

  const last7Days = useMemo(() => getLast7DaysSummary(history), [history]);
  const weeklyTotal = useMemo(
    () => last7Days.reduce((sum, d) => sum + d.count, 0),
    [last7Days]
  );
  const weeklyGoals = useMemo(
    () => last7Days.reduce((sum, d) => sum + d.goals, 0),
    [last7Days]
  );
  const activeDaysLast7 = useMemo(
    () => last7Days.filter((d) => d.count > 0).length,
    [last7Days]
  );

  const allTimeTotal = useMemo(
    () => Object.values(history).reduce((sum, rec) => sum + rec.count, 0),
    [history]
  );

  const maxDayCount = useMemo(
    () => Math.max(1, ...last7Days.map((d) => d.count)),
    [last7Days]
  );

  const categoryTotals = useMemo(() => getCategoryBreakdown(history), [history]);
  const maxCategoryCount = useMemo(
    () =>
      Math.max(
        1,
        ...DHIKR_CATEGORIES.map((cat) => categoryTotals[cat.id] ?? 0)
      ),
    [categoryTotals]
  );

  return (
    <div
      data-testid="stats-view"
      className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8 space-y-6"
    >
      {/* Header */}
      <div className="border-b border-[var(--border-hairline)] pb-4">
        <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent-primary)]">
          {t('Faollik tahlili')}
        </span>
        <h1 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          {t('Kunlik va Haftalik Statistika')}
        </h1>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span>{t('Bugungi zikr')}</span>
            <Flame className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
          </div>
          <div
            data-testid="stats-today-total"
            className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight tabular-nums text-[var(--text-primary)]"
          >
            {todayCount.toLocaleString('en-US')}
          </div>
          <p className="mt-1 text-xs text-[var(--text-secondary)] tabular-nums">
            {t(`${todayGoals} ta davr · ${todayCompletedItems} ta maqsad`)}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span>{t('Haftalik (7 kun)')}</span>
            <Calendar className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
          </div>
          <div
            data-testid="stats-weekly-total"
            className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight tabular-nums text-[var(--text-primary)]"
          >
            {weeklyTotal.toLocaleString('en-US')}
          </div>
          <p className="mt-1 text-xs text-[var(--text-secondary)] tabular-nums">
            {t(`${activeDaysLast7} / 7 faol kun`)}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span>{t('Haftalik davrlar')}</span>
            <CheckCircle2 className="h-4 w-4 text-[var(--accent-milestone)]" aria-hidden="true" />
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight tabular-nums text-[var(--text-primary)]">
            {weeklyGoals.toLocaleString('en-US')}
          </div>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            {t("Yakunlangan maqsadlar")}
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span>{t('Jami barcha vaqt')}</span>
            <Award className="h-4 w-4 text-[var(--accent-milestone)]" aria-hidden="true" />
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight tabular-nums text-[var(--text-primary)]">
            {allTimeTotal.toLocaleString('en-US')}
          </div>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            {t("Umumiy zikrlar adadi")}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 7-Day Bar Chart */}
        <section className="lg:col-span-7 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                {t("Oxirgi 7 kunlik dinamika")}
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                {t("Har bir kundagi jami zikrlar soni")}
              </p>
            </div>
            <span className="text-xs font-semibold text-[var(--accent-primary)] tabular-nums">
              {t(`Jami: ${weeklyTotal.toLocaleString('en-US')}`)}
            </span>
          </div>

          <div
            data-testid="weekly-bar-chart"
            className="grid grid-cols-7 gap-2 sm:gap-3 items-end h-48 pt-6"
          >
            {last7Days.map((day) => {
              const heightPct =
                day.count === 0 ? 4 : Math.max(10, Math.round((day.count / maxDayCount) * 100));
              return (
                <div
                  key={day.dateKey}
                  className="h-full flex flex-col items-center justify-end gap-2"
                >
                  <span className="text-[11px] font-semibold tabular-nums text-[var(--text-secondary)]">
                    {day.count > 0 ? day.count.toLocaleString('en-US') : '0'}
                  </span>

                  <div className="w-full flex-1 flex items-end justify-center">
                    <div
                      title={`${day.dateKey}: ${day.count}`}
                      className={`w-full max-w-[38px] rounded-t-xl transition-all duration-300 ${
                        day.isToday
                          ? 'bg-[var(--accent-primary)]'
                          : day.count > 0
                            ? 'bg-[var(--accent-primary)]/45'
                            : 'bg-[var(--bg-subtle)]'
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>

                  <div className="text-center leading-tight">
                    <div
                      className={`text-xs font-semibold ${
                        day.isToday
                          ? 'text-[var(--accent-primary)]'
                          : 'text-[var(--text-primary)]'
                      }`}
                    >
                      {t(day.dayShort)}
                    </div>
                    <div className="text-[11px] tabular-nums text-[var(--text-secondary)]">
                      {day.dayNumber}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Category Breakdown */}
        <section className="lg:col-span-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              {t("Toifalar bo'yicha ulush")}
            </h2>
          </div>

          <div className="space-y-3.5">
            {DHIKR_CATEGORIES.map((cat) => {
              const count = categoryTotals[cat.id] ?? 0;
              const pct = count === 0 ? 0 : Math.max(4, Math.round((count / maxCategoryCount) * 100));
              return (
                <div key={cat.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[var(--text-primary)] truncate">
                      {t(cat.shortLabel)}
                    </span>
                    <span className="font-semibold tabular-nums text-[var(--text-secondary)]">
                      {count.toLocaleString('en-US')}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[var(--accent-primary)] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
