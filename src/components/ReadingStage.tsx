import React from 'react';
import { BookOpen, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { DHIKR_CATEGORIES } from '../data/dhikrLibrary';
import { DhikrItem } from '../types/dhikr';
import { formatUzbek, UzbekScript } from '../utils/uzbekScript';

interface ReadingStageProps {
  dhikr: DhikrItem;
  script: UzbekScript;
  isCompletedToday: boolean;
  totalItems: number;
  onPrevDhikr: () => void;
  onNextDhikr: () => void;
}

export const ReadingStage: React.FC<ReadingStageProps> = ({
  dhikr,
  script,
  isCompletedToday,
  totalItems,
  onPrevDhikr,
  onNextDhikr,
}) => {
  const t = (text: string) => formatUzbek(text, script);
  const categoryMeta = DHIKR_CATEGORIES.find((c) => c.id === dhikr.category);

  return (
    <section
      data-testid="reading-stage"
      aria-label={t("O'qish maydoni")}
      className="space-y-4 sm:space-y-5"
    >
      {/* Quiet Metadata + Prev/Next */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--accent-primary)]">
            {t(categoryMeta?.shortLabel ?? '')}
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            #{dhikr.number} / {totalItems}
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {t(`Tavsiya: ${dhikr.target}`)}
          </span>
          {isCompletedToday && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-primary)]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('Bajarildi')}</span>
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onPrevDhikr}
            aria-label={t('Oldingi zikr')}
            data-testid="prev-dhikr-button"
            className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onNextDhikr}
            aria-label={t('Keyingi zikr')}
            data-testid="next-dhikr-button"
            className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Title */}
      <h1 className="font-display text-lg sm:text-2xl font-bold tracking-tight text-[var(--text-primary)] leading-snug text-balance">
        {t(dhikr.title)}
      </h1>

      {/* Primary Hero Recitation Surface: Large Clear Uzbek Transliteration + Maximally Small Arabic */}
      <div
        data-testid="recitation-box"
        className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-4 shadow-[var(--shadow-elevated)]"
      >
        <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--accent-primary)]">
          <span>{t("O'qilishi")}</span>
          <span className="text-[var(--text-secondary)] font-medium">
            {t("Asosiy zikr matni")}
          </span>
        </div>

        {/* HERO: Large Crisp Uzbek Transliteration */}
        <p
          data-testid="recitation-transliteration"
          className="text-[18px] sm:text-[23px] lg:text-[25px] font-semibold leading-[1.58] tracking-[-0.01em] text-[var(--text-primary)] select-text"
        >
          {t(dhikr.transliteration)}
        </p>

        {/* Maximally Compact Arabic Reference Line */}
        <div className="border-t border-[var(--border-hairline)] pt-3">
          <p
            lang="ar"
            dir="rtl"
            data-testid="recitation-arabic"
            className="font-arabic text-[12px] sm:text-[13px] leading-[1.75] text-[var(--text-secondary)] text-right select-text"
          >
            {dhikr.arabic}
          </p>
        </div>
      </div>

      {/* Subordinate Meaning & Source */}
      <div className="space-y-3 px-1">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-[var(--text-secondary)]">
            {t("Ma'nosi")}
          </span>
          <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-relaxed select-text">
            {t(dhikr.meaning)}
          </p>
        </div>

        <div className="pt-3 border-t border-[var(--border-hairline)] flex items-start gap-2 text-xs text-[var(--accent-milestone)]">
          <BookOpen className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
          <p className="font-medium leading-relaxed">
            <span className="font-semibold">{t('Manba')}:</span>{' '}
            {t(dhikr.source)}
          </p>
        </div>
      </div>
    </section>
  );
};
