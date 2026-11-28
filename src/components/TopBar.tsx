import React from 'react';
import {
  BarChart3,
  BookOpenText,
  Moon,
  Search,
  Sun,
  Target,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AppTab } from '../types/dhikr';
import { formatUzbek, UzbekScript } from '../utils/uzbekScript';
import { PWAInstallButton } from './PWAInstallButton';

interface TopBarProps {
  activeTab: AppTab;
  totalItems: number;
  completedTodayCount: number;
  activeChallengesCount: number;
  script: UzbekScript;
  theme: 'light' | 'dark';
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  onChangeTab: (tab: AppTab) => void;
  onOpenDrawer: () => void;
  onChangeScript: (script: UzbekScript) => void;
  onToggleFeedback: () => void;
  onToggleTheme: () => void;
}

const TABS: {
  id: AppTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'tasbih', label: 'Tasbeh', icon: BookOpenText },
  { id: 'challenges', label: 'Chellenj', icon: Target },
  { id: 'stats', label: 'Statistika', icon: BarChart3 },
];

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  totalItems,
  completedTodayCount,
  activeChallengesCount,
  script,
  theme,
  soundEnabled,
  vibrationEnabled,
  onChangeTab,
  onOpenDrawer,
  onChangeScript,
  onToggleFeedback,
  onToggleTheme,
}) => {
  const t = (text: string) => formatUzbek(text, script);
  const feedbackOn = soundEnabled || vibrationEnabled;

  return (
    <header
      data-testid="pinned-top-menu"
      className="sticky top-0 shrink-0 z-30 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 backdrop-blur-md"
    >
      {/* Row 1: Brand + (Desktop Finder & Tabs) + Utility Controls */}
      <div className="mx-auto max-w-6xl h-12 sm:h-13 px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-display text-[15px] sm:text-[17px] font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0">
            {t('Zikr & Baraka')}
          </span>

          {/* Desktop Quick Zikr Finder */}
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label={t(`Zikr qidirish va tanlash (${totalItems})`)}
            data-testid="open-drawer-button"
            className="hidden md:inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Search
              className="h-3.5 w-3.5 text-[var(--accent-primary)]"
              aria-hidden="true"
            />
            <span>{t('Zikrlar')}</span>
            <span className="text-[var(--text-secondary)] tabular-nums">
              {completedTodayCount > 0
                ? `${completedTodayCount}/${totalItems}`
                : totalItems}
            </span>
          </button>
        </div>

        {/* Center Desktop Navigation Tabs */}
        <nav
          aria-label={t("Bo'limlar")}
          className="hidden md:flex items-center gap-6 h-full"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeTab(tab.id)}
                aria-current={active ? 'page' : undefined}
                data-testid={`nav-tab-${tab.id}`}
                className={`relative h-full inline-flex items-center gap-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'text-[var(--accent-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(tab.label)}</span>
                {tab.id === 'challenges' && activeChallengesCount > 0 && (
                  <span className="tabular-nums opacity-85">
                    ({activeChallengesCount})
                  </span>
                )}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 inset-x-0 h-[2px] rounded-full bg-[var(--accent-primary)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <div
            role="group"
            aria-label={t('Yozuv turi')}
            className="inline-flex items-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeScript('lotin')}
              aria-pressed={script === 'lotin'}
              className={`min-h-[28px] sm:min-h-[30px] rounded-lg px-2 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                script === 'lotin'
                  ? 'bg-[var(--accent-primary)] text-white dark:text-[#0D1112]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Lotin
            </button>
            <button
              type="button"
              onClick={() => onChangeScript('kirill')}
              aria-pressed={script === 'kirill'}
              className={`min-h-[28px] sm:min-h-[30px] rounded-lg px-2 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                script === 'kirill'
                  ? 'bg-[var(--accent-primary)] text-white dark:text-[#0D1112]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Кирилл
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleFeedback}
            aria-label={
              feedbackOn
                ? t("Ovoz va tebranishni o'chirish")
                : t('Ovoz va tebranishni yoqish')
            }
            aria-pressed={feedbackOn}
            className={`inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] transition-colors shrink-0 cursor-pointer ${
              feedbackOn
                ? 'text-[var(--accent-primary)] hover:bg-[var(--bg-subtle)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {feedbackOn ? (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? t("Yorug' rejim") : t("Qorong'i rejim")
            }
            className="inline-flex min-h-[34px] min-w-[34px] items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors shrink-0 cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <PWAInstallButton script={script} />
        </div>
      </div>

      {/* Row 2 (Mobile): Pinned Quick Zikr Finder + Navigation Tabs */}
      <nav
        aria-label={t("Mobil bo'limlar")}
        className="md:hidden border-t border-[var(--border-hairline)] px-2 py-1 grid grid-cols-4 items-center gap-1"
      >
        <button
          type="button"
          onClick={onOpenDrawer}
          aria-label={t(`Zikr qidirish va tanlash (${totalItems})`)}
          data-testid="mobile-open-drawer-button"
          className="min-h-[34px] inline-flex items-center justify-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-1 text-[10.5px] font-semibold text-[var(--text-primary)] whitespace-nowrap cursor-pointer"
        >
          <Search
            className="h-3 w-3 shrink-0 text-[var(--accent-primary)]"
            aria-hidden="true"
          />
          <span>{t('Zikrlar')}</span>
        </button>

        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeTab(tab.id)}
              aria-current={active ? 'page' : undefined}
              data-testid={`mobile-nav-tab-${tab.id}`}
              className={`min-h-[34px] inline-flex items-center justify-center gap-1 rounded-xl px-1 text-[10.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{t(tab.label)}</span>
              {tab.id === 'challenges' && activeChallengesCount > 0 && (
                <span className="tabular-nums opacity-85">
                  ({activeChallengesCount})
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
