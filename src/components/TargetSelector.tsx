import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, SlidersHorizontal, X } from 'lucide-react';
import { ABJAD_SUGGESTIONS, TARGET_OPTIONS } from '../data/dhikrLibrary';
import { TargetCount } from '../types/dhikr';
import { validateCustomAbjadTarget } from '../utils/tasbihLogic';
import { formatUzbek, UzbekScript } from '../utils/uzbekScript';

interface TargetSelectorProps {
  targetCount: TargetCount;
  script: UzbekScript;
  onChangeTarget: (target: TargetCount) => void;
  compact?: boolean;
}

export const TargetSelector: React.FC<TargetSelectorProps> = ({
  targetCount,
  script,
  onChangeTarget,
  compact = false,
}) => {
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [abjadInput, setAbjadInput] = useState(
    targetCount !== null ? String(targetCount) : '313'
  );
  const [inputError, setInputError] = useState<string | null>(null);

  const t = (text: string) => formatUzbek(text, script);

  const isPresetValue = TARGET_OPTIONS.some((opt) => opt.value === targetCount);
  const isCustomAbjadActive = targetCount !== null && !isPresetValue;

  useEffect(() => {
    if (!showCustomModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowCustomModal(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showCustomModal]);

  const openAbjadModal = () => {
    setAbjadInput(targetCount !== null ? String(targetCount) : '313');
    setInputError(null);
    setShowCustomModal(true);
  };

  const handleSubmitAbjad = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = validateCustomAbjadTarget(abjadInput);
    if (valid === null) {
      setInputError(t("1 dan 100 000 gacha bo'lgan butun son kiriting."));
      return;
    }
    onChangeTarget(valid);
    setShowCustomModal(false);
  };

  return (
    <>
      <div
        role="group"
        aria-label={t('Maqsad soni')}
        className="flex flex-wrap items-center gap-1.5"
      >
        {TARGET_OPTIONS.map((option) => {
          const active = targetCount === option.value;
          return (
            <button
              key={option.label}
              type="button"
              onClick={() => onChangeTarget(option.value)}
              aria-pressed={active}
              data-testid={`target-preset-${option.value === null ? 'inf' : option.value}`}
              className={`${
                compact ? 'min-h-[34px] px-2.5 text-xs' : 'min-h-[36px] px-3 text-xs'
              } rounded-xl border font-semibold tabular-nums transition-colors cursor-pointer ${
                active
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white dark:text-[#0B0F0E]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              {option.label}
            </button>
          );
        })}

        <button
          type="button"
          onClick={openAbjadModal}
          aria-pressed={isCustomAbjadActive}
          data-testid="target-abjad-button"
          className={`${
            compact ? 'min-h-[34px] px-2.5 text-xs' : 'min-h-[36px] px-3 text-xs'
          } inline-flex items-center gap-1.5 rounded-xl border font-semibold tabular-nums transition-colors cursor-pointer ${
            isCustomAbjadActive
              ? 'border-[var(--accent-milestone)] bg-[var(--accent-milestone-soft)] text-[var(--accent-milestone)]'
              : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
          }`}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            {isCustomAbjadActive
              ? `${targetCount}`
              : t('Abjad')}
          </span>
        </button>
      </div>

      {showCustomModal &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="abjad-modal-title"
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
          >
            <div
              onClick={() => setShowCustomModal(false)}
              className="absolute inset-0"
              aria-hidden="true"
            />
            <div className="relative z-10 w-full max-w-sm rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2
                  id="abjad-modal-title"
                  className="text-base font-bold text-[var(--text-primary)]"
                >
                  {t("Abjad / Shaxsiy maqsad")}
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  {t("Istalgan zikr sonini kiriting (1 – 100 000)")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCustomModal(false)}
                aria-label={t('Yopish')}
                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-xl border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmitAbjad} className="space-y-3">
              <div>
                <label
                  htmlFor="abjad-number-input"
                  className="block text-xs font-semibold text-[var(--text-secondary)] mb-1.5"
                >
                  {t("Maqsad soni")}
                </label>
                <input
                  id="abjad-number-input"
                  type="number"
                  min={1}
                  max={100000}
                  step={1}
                  autoFocus
                  value={abjadInput}
                  onChange={(e) => {
                    setAbjadInput(e.target.value);
                    setInputError(null);
                  }}
                  data-testid="abjad-custom-input"
                  className="w-full min-h-[44px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 text-base font-bold tabular-nums text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
                {inputError && (
                  <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                    {inputError}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-[var(--text-secondary)]">
                  {t("Mashhur Abjad va vazifa adadlari:")}
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {ABJAD_SUGGESTIONS.map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => {
                        onChangeTarget(item.value);
                        setShowCustomModal(false);
                      }}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-left hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
                    >
                      <div className="text-sm font-bold text-[var(--accent-primary)] tabular-nums">
                        {item.value}
                      </div>
                      <div className="text-[11px] text-[var(--text-secondary)] truncate">
                        {t(item.note)}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                data-testid="abjad-apply-button"
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] text-sm font-semibold text-white dark:text-[#0B0F0E] hover:bg-[var(--accent-primary-hover)] transition-colors cursor-pointer"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>{t('Saqlash')}</span>
              </button>
              </form>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
