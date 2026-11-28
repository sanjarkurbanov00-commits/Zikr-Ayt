import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Search, X } from 'lucide-react';
import { DHIKR_CATEGORIES } from '../data/dhikrLibrary';
import {
  DhikrCategoryId,
  DhikrItem,
  DhikrProgressEntry,
} from '../types/dhikr';
import { filterDhikrs } from '../utils/tasbihLogic';
import { formatUzbek, UzbekScript } from '../utils/uzbekScript';

interface AdhkarDrawerProps {
  isOpen: boolean;
  items: DhikrItem[];
  activeDhikrId: string;
  completedTodayIds: string[];
  progressByDhikrId: Record<string, DhikrProgressEntry>;
  script: UzbekScript;
  onClose: () => void;
  onSelectDhikr: (item: DhikrItem) => void;
}

export const AdhkarDrawer: React.FC<AdhkarDrawerProps> = ({
  isOpen,
  items,
  activeDhikrId,
  completedTodayIds,
  progressByDhikrId,
  script,
  onClose,
  onSelectDhikr,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<
    DhikrCategoryId | 'all'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const t = (text: string) => formatUzbek(text, script);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  const filteredItems = useMemo(
    () => filterDhikrs(items, selectedCategory, searchQuery),
    [items, selectedCategory, searchQuery]
  );

  const groupedSections = useMemo(() => {
    return DHIKR_CATEGORIES.map((cat) => ({
      category: cat,
      entries: filteredItems.filter((item) => item.category === cat.id),
    })).filter((group) => group.entries.length > 0);
  }, [filteredItems]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { all: items.length };
    for (const item of items) {
      map[item.category] = (map[item.category] ?? 0) + 1;
    }
    return map;
  }, [items]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('Zikr va duolar kutubxonasi')}
      className="fixed inset-0 z-50 flex justify-start bg-black/45 backdrop-blur-xs"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0"
      />

      {/* Slide-over Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-lg flex-col border-r border-[var(--border-hairline)] bg-[var(--bg-canvas)] shadow-2xl">
        {/* Drawer Header */}
        <div className="shrink-0 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 sm:px-5 pt-4 pb-3 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base sm:text-lg font-bold tracking-tight text-[var(--text-primary)]">
                {t('Zikr va Duolar Kutubxonasi')}
              </h2>
              <p className="text-xs text-[var(--text-secondary)] tabular-nums">
                {t(
                  `Jami ${items.length} ta · Bugun bajarilgan: ${completedTodayIds.length}`
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t("Ro'yxatni yopish")}
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-secondary)]"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="text"
              role="searchbox"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('Qidirish (Lotin / Кирилл / Manba)...')}
              aria-label={t('Zikrlarni qidirish')}
              className="w-full min-h-[40px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] pl-9 pr-9 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t('Qidiruvni tozalash')}
                className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Category Filter Chips */}
          <div
            role="tablist"
            aria-label={t('Toifalar')}
            className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`min-h-[34px] rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[var(--accent-primary)] text-white dark:text-[#0B0F0E]'
                  : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t(`Barchasi (${categoryCounts.all ?? 0})`)}
            </button>

            {DHIKR_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`min-h-[34px] rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-primary)] text-white dark:text-[#0B0F0E]'
                      : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {t(`${cat.shortLabel} (${categoryCounts[cat.id] ?? 0})`)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grouped List */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-4 sm:px-5 py-4 space-y-6">
          {groupedSections.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="text-sm font-semibold text-[var(--text-primary)]">
                {t('Hech narsa topilmadi')}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">
                {t("Boshqa kalit so'z kiriting yoki filtrlarni tozalang.")}
              </p>
            </div>
          ) : (
            groupedSections.map(({ category, entries }) => (
              <section key={category.id} aria-label={t(category.label)}>
                <h3 className="text-xs font-semibold tracking-wide text-[var(--text-secondary)] pb-2 border-b border-[var(--border-hairline)]">
                  {t(category.label)}{' '}
                  <span className="tabular-nums">({entries.length})</span>
                </h3>

                <ul className="divide-y divide-[var(--border-hairline)]">
                  {entries.map((item) => {
                    const isActive = item.id === activeDhikrId;
                    const isCompleted = completedTodayIds.includes(item.id);
                    const savedProgress = progressByDhikrId[item.id];
                    const savedCount = savedProgress?.count ?? 0;
                    const savedTarget =
                      savedProgress?.targetCount !== undefined
                        ? savedProgress.targetCount
                        : item.target;

                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectDhikr(item);
                            onClose();
                          }}
                          data-testid={`drawer-item-${item.id}`}
                          className={`w-full text-left py-3 px-2.5 my-0.5 rounded-xl flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[var(--accent-primary-soft)]'
                              : 'hover:bg-[var(--bg-subtle)]/70'
                          }`}
                        >
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-[var(--text-secondary)] tabular-nums shrink-0">
                                {String(item.number).padStart(2, '0')}
                              </span>
                              <span
                                className={`text-sm font-semibold leading-snug ${
                                  isActive
                                    ? 'text-[var(--accent-primary)]'
                                    : 'text-[var(--text-primary)]'
                                }`}
                              >
                                {t(item.title)}
                              </span>
                            </div>

                            <p className="text-xs text-[var(--text-secondary)] truncate">
                              {t(item.source)}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0 pt-0.5">
                            {isCompleted && (
                              <CheckCircle2
                                className="h-4 w-4 text-[var(--accent-primary)]"
                                aria-label={t('Bugun bajarilgan')}
                              />
                            )}
                            <span
                              className={`text-xs font-semibold tabular-nums ${
                                savedCount > 0
                                  ? 'text-[var(--accent-primary)]'
                                  : 'text-[var(--text-secondary)]'
                              }`}
                            >
                              {savedCount > 0
                                ? `${savedCount}/${savedTarget === null ? '∞' : savedTarget}`
                                : `${savedTarget === null ? '∞' : `${savedTarget}x`}`}
                            </span>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))
          )}
        </div>
      </aside>
    </div>
  );
};
