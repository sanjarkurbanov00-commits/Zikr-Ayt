import React, { useEffect, useRef, useState } from 'react';
import { Check, RotateCcw, SlidersHorizontal, Target, X } from 'lucide-react';
import { DhikrChallenge, TargetCount } from '../types/dhikr';
import { computeChallengeMetrics, computeProgressRatio } from '../utils/tasbihLogic';
import { formatUzbek, UzbekScript } from '../utils/uzbekScript';
import { TargetSelector } from './TargetSelector';

interface PrecisionCounterProps {
  currentCount: number;
  targetCount: TargetCount;
  cycles: number;
  todayTotal: number;
  justCompletedCycle: boolean;
  activeChallenge: DhikrChallenge | null;
  script: UzbekScript;
  onTap: () => void;
  onChangeTarget: (target: TargetCount) => void;
  onReset: () => void;
  onOpenChallenges: () => void;
}

interface TapRipple {
  id: number;
  x: number;
  y: number;
}

const HOLD_DURATION_MS = 1500;

export const PrecisionCounter: React.FC<PrecisionCounterProps> = ({
  currentCount,
  targetCount,
  cycles,
  todayTotal,
  justCompletedCycle,
  activeChallenge,
  script,
  onTap,
  onChangeTarget,
  onReset,
  onOpenChallenges,
}) => {
  const [ripples, setRipples] = useState<TapRipple[]>([]);
  const [holdProgress, setHoldProgress] = useState(0);
  const [showMobileTargetSheet, setShowMobileTargetSheet] = useState(false);

  const rippleIdRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const holdStartRef = useRef<number | null>(null);

  const t = (text: string) => formatUzbek(text, script);
  const progress = computeProgressRatio(currentCount, targetCount);

  // Desktop Dial SVG metrics
  const desktopSize = 228;
  const desktopStroke = 7;
  const desktopRadius = (desktopSize - desktopStroke) / 2;
  const desktopCirc = 2 * Math.PI * desktopRadius;
  const desktopDashOffset = desktopCirc * (1 - progress);

  // Mobile Circular Dial SVG metrics (inside 35dvh stage)
  const mobileSize = 164;
  const mobileStroke = 6;
  const mobileRadius = (mobileSize - mobileStroke) / 2;
  const mobileCirc = 2 * Math.PI * mobileRadius;
  const mobileDashOffset = mobileCirc * (1 - progress);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const startHold = () => {
    if (currentCount === 0 && cycles === 0) return;
    holdStartRef.current = performance.now();

    const step = (now: number) => {
      if (holdStartRef.current === null) return;
      const elapsed = now - holdStartRef.current;
      const pct = Math.min(1, elapsed / HOLD_DURATION_MS);
      setHoldProgress(pct);

      if (pct >= 1) {
        holdStartRef.current = null;
        setHoldProgress(0);
        onReset();
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  };

  const cancelHold = () => {
    holdStartRef.current = null;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setHoldProgress(0);
  };

  const spawnRipple = (
    clientX: number | undefined,
    clientY: number | undefined,
    targetEl: HTMLElement
  ) => {
    const rect = targetEl.getBoundingClientRect();
    const x =
      typeof clientX === 'number' && clientX > 0
        ? clientX - rect.left
        : rect.width / 2;
    const y =
      typeof clientY === 'number' && clientY > 0
        ? clientY - rect.top
        : rect.height / 2;
    const id = ++rippleIdRef.current;
    setRipples((prev) => [...prev.slice(-4), { id, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 520);
  };

  const handleDialTap = (e: React.MouseEvent<HTMLButtonElement>) => {
    spawnRipple(e.clientX, e.clientY, e.currentTarget);
    onTap();
  };

  const challengeMetrics = activeChallenge
    ? computeChallengeMetrics(activeChallenge)
    : null;

  const holdRingRadius = 11;
  const holdRingCirc = 2 * Math.PI * holdRingRadius;
  const holdRingOffset = holdRingCirc * (1 - holdProgress);

  return (
    <>
      {/* DESKTOP RIGHT COLUMN (~35% width): Sculpted Circular Tasbih Instrument */}
      <aside className="hidden lg:block lg:sticky lg:top-20 space-y-4">
        <div className="rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-5 shadow-[var(--shadow-elevated)]">
          {/* Header Meta */}
          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <span className="font-semibold text-[var(--text-primary)]">
              {t('Tasbeh')}
            </span>
            <div className="flex items-center gap-2 tabular-nums">
              {cycles > 0 && <span>{t(`${cycles} davr`)}</span>}
              {cycles > 0 && <span aria-hidden="true">·</span>}
              <span>{t(`Bugun: ${todayTotal}`)}</span>
            </div>
          </div>

          {/* True Circular Tactile Dial */}
          <div className="flex justify-center py-1">
            <div
              className="rounded-full p-2.5 bg-[var(--bg-dial-well)] border border-[var(--border-hairline)]"
            >
              <button
                type="button"
                onClick={handleDialTap}
                data-testid="desktop-tap-button"
                aria-label={t(
                  `Sanash. Hozirgi hisob ${currentCount}${
                    targetCount !== null ? `, maqsad ${targetCount}` : ''
                  }`
                )}
                className="relative inline-flex items-center justify-center rounded-full bg-[var(--bg-surface)] select-none touch-manipulation overflow-hidden cursor-pointer active:scale-[0.97] transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] shadow-[var(--shadow-dial)]"
                style={{ width: desktopSize, height: desktopSize }}
              >
                {ripples.map((ripple) => (
                  <span
                    key={ripple.id}
                    aria-hidden="true"
                    className="pointer-events-none absolute h-28 w-28 rounded-full bg-[var(--accent-primary)] animate-tap-ripple"
                    style={{ left: ripple.x, top: ripple.y }}
                  />
                ))}

                <svg
                  width={desktopSize}
                  height={desktopSize}
                  viewBox={`0 0 ${desktopSize} ${desktopSize}`}
                  className="-rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx={desktopSize / 2}
                    cy={desktopSize / 2}
                    r={desktopRadius}
                    fill="none"
                    stroke="var(--border-hairline)"
                    strokeWidth={desktopStroke}
                  />
                  <circle
                    cx={desktopSize / 2}
                    cy={desktopSize / 2}
                    r={desktopRadius}
                    fill="none"
                    stroke={
                      justCompletedCycle
                        ? 'var(--accent-milestone)'
                        : 'var(--accent-primary)'
                    }
                    strokeWidth={desktopStroke}
                    strokeLinecap="round"
                    strokeDasharray={desktopCirc}
                    strokeDashoffset={desktopDashOffset}
                    className="transition-[stroke-dashoffset,stroke] duration-200 ease-out"
                  />
                </svg>

                <div className="absolute inset-5 rounded-full flex flex-col items-center justify-center text-center px-3">
                  <div
                    data-testid="counter-display-desktop"
                    className="font-display flex items-baseline justify-center gap-1 tabular-nums"
                  >
                    <span className="text-[48px] font-bold tracking-tight leading-none text-[var(--text-primary)]">
                      {currentCount}
                    </span>
                    <span className="text-base font-semibold text-[var(--text-secondary)]">
                      / {targetCount === null ? '∞' : targetCount}
                    </span>
                  </div>

                  {justCompletedCycle ? (
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-milestone)]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t('Maqsad bajarildi')}</span>
                    </span>
                  ) : (
                    <span className="mt-2 text-xs font-medium text-[var(--text-secondary)]">
                      {t('Bosing yoki Space')}
                    </span>
                  )}
                </div>
              </button>
            </div>
          </div>

          {/* Target Presets + Abjad */}
          <div className="space-y-2 pt-2 border-t border-[var(--border-hairline)]">
            <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
              <span className="font-medium">{t('Maqsad / Abjad')}</span>
              <span className="tabular-nums">
                {targetCount === null ? '∞' : `${targetCount} ${t('marta')}`}
              </span>
            </div>
            <TargetSelector
              targetCount={targetCount}
              script={script}
              onChangeTarget={onChangeTarget}
            />
          </div>

          {/* Press-and-Hold 1.5s Reset Button */}
          <div className="flex items-center justify-between pt-2 border-t border-[var(--border-hairline)]">
            <span className="text-xs text-[var(--text-secondary)]">
              {holdProgress > 0
                ? t("Qayta o'rnatilmoqda...")
                : t('Qayta boshlash (1.5s)')}
            </span>

            <button
              type="button"
              data-testid="reset-hold-button-desktop"
              aria-label={t("Hisobni 0 ga tushirish uchun 1.5 soniya bosib turing")}
              disabled={currentCount === 0 && cycles === 0}
              onPointerDown={startHold}
              onPointerUp={cancelHold}
              onPointerLeave={cancelHold}
              onPointerCancel={cancelHold}
              className="relative inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs font-semibold text-[var(--text-primary)] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[var(--bg-subtle)] select-none touch-none transition-colors cursor-pointer"
            >
              <span className="relative inline-flex h-5 w-5 items-center justify-center">
                <svg
                  className="h-5 w-5 -rotate-90"
                  viewBox="0 0 26 26"
                  aria-hidden="true"
                >
                  <circle
                    cx="13"
                    cy="13"
                    r={holdRingRadius}
                    fill="none"
                    stroke="var(--border-hairline)"
                    strokeWidth="2"
                  />
                  {holdProgress > 0 && (
                    <circle
                      cx="13"
                      cy="13"
                      r={holdRingRadius}
                      fill="none"
                      stroke="var(--accent-milestone)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray={holdRingCirc}
                      strokeDashoffset={holdRingOffset}
                    />
                  )}
                </svg>
                <RotateCcw
                  className="h-3 w-3 absolute text-[var(--text-secondary)]"
                  aria-hidden="true"
                />
              </span>
              <span>0</span>
            </button>
          </div>
        </div>

        {/* Active Challenge Compact Card */}
        {activeChallenge && challengeMetrics && (
          <button
            type="button"
            onClick={onOpenChallenges}
            className="w-full text-left rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 space-y-2.5 hover:bg-[var(--bg-subtle)]/50 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-primary)]">
                <Target className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('Faol chellenj')}</span>
              </span>
              <span className="tabular-nums text-[var(--text-secondary)]">
                {Math.round(challengeMetrics.percentComplete)}%
              </span>
            </div>
            <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
              {t(activeChallenge.title)}
            </p>
            <div className="h-1.5 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--accent-primary)] transition-all duration-300"
                style={{ width: `${challengeMetrics.percentComplete}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-[var(--text-secondary)] tabular-nums">
              <span>
                {activeChallenge.completedTotal.toLocaleString('en-US')} /{' '}
                {activeChallenge.targetTotal.toLocaleString('en-US')}
              </span>
              <span>
                {t(`Kunlik: ${challengeMetrics.dailyTargetPace.toLocaleString('en-US')}`)}
              </span>
            </div>
          </button>
        )}
      </aside>

      {/* MOBILE 35% CIRCULAR TAP STAGE (< lg) */}
      <section
        data-testid="circular-tap-stage"
        aria-label={t('Tasbeh sanash maydoni')}
        className="lg:hidden h-[35dvh] min-h-[250px] max-h-[330px] shrink-0 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex flex-col justify-between shadow-[0_-10px_30px_-15px_rgba(17,24,23,0.12)]"
      >
        {/* Top Utility Bar inside 35% Stage */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowMobileTargetSheet(true)}
            aria-label={t('Maqsad va Abjad sonini tanlash')}
            data-testid="mobile-target-trigger"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs font-semibold text-[var(--text-primary)] tabular-nums cursor-pointer"
          >
            <SlidersHorizontal
              className="h-3.5 w-3.5 text-[var(--accent-primary)]"
              aria-hidden="true"
            />
            <span>
              {t('Maqsad')}: {targetCount === null ? '∞' : targetCount}
            </span>
          </button>

          <div className="text-xs font-medium text-[var(--text-secondary)] tabular-nums">
            {t(`Bugun: ${todayTotal}`)}
            {cycles > 0 ? ` · ${cycles}x` : ''}
          </div>

          <button
            type="button"
            data-testid="reset-hold-button-mobile"
            aria-label={t("Hisobni 0 ga tushirish uchun 1.5 soniya bosib turing")}
            disabled={currentCount === 0 && cycles === 0}
            onPointerDown={startHold}
            onPointerUp={cancelHold}
            onPointerLeave={cancelHold}
            onPointerCancel={cancelHold}
            className="relative inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 text-xs font-semibold text-[var(--text-primary)] disabled:opacity-40 select-none touch-none cursor-pointer"
          >
            <span className="relative inline-flex h-4 w-4 items-center justify-center">
              <svg
                className="h-4 w-4 -rotate-90"
                viewBox="0 0 26 26"
                aria-hidden="true"
              >
                <circle
                  cx="13"
                  cy="13"
                  r={holdRingRadius}
                  fill="none"
                  stroke="var(--border-hairline)"
                  strokeWidth="2"
                />
                {holdProgress > 0 && (
                  <circle
                    cx="13"
                    cy="13"
                    r={holdRingRadius}
                    fill="none"
                    stroke="var(--accent-milestone)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={holdRingCirc}
                    strokeDashoffset={holdRingOffset}
                  />
                )}
              </svg>
              <RotateCcw
                className="h-2.5 w-2.5 absolute text-[var(--text-secondary)]"
                aria-hidden="true"
              />
            </span>
            <span>0</span>
          </button>
        </div>

        {/* Centered True Circular Tap Button */}
        <div className="flex-1 flex items-center justify-center">
          <div className="rounded-full p-2 bg-[var(--bg-dial-well)] border border-[var(--border-hairline)]">
            <button
              type="button"
              onClick={handleDialTap}
              data-testid="circular-tap-button"
              aria-label={t(
                `Tasbeh sanash +1. Hozirgi hisob ${currentCount}${
                  targetCount !== null ? `, maqsad ${targetCount}` : ''
                }`
              )}
              className="relative overflow-hidden rounded-full bg-[var(--bg-surface)] flex items-center justify-center select-none touch-manipulation active:scale-[0.96] transition-transform cursor-pointer shadow-[var(--shadow-dial)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              style={{ width: mobileSize, height: mobileSize }}
            >
              {ripples.map((ripple) => (
                <span
                  key={ripple.id}
                  aria-hidden="true"
                  className="pointer-events-none absolute h-24 w-24 rounded-full bg-[var(--accent-primary)] animate-tap-ripple"
                  style={{ left: ripple.x, top: ripple.y }}
                />
              ))}

              <svg
                width={mobileSize}
                height={mobileSize}
                viewBox={`0 0 ${mobileSize} ${mobileSize}`}
                className="-rotate-90"
                aria-hidden="true"
              >
                <circle
                  cx={mobileSize / 2}
                  cy={mobileSize / 2}
                  r={mobileRadius}
                  fill="none"
                  stroke="var(--border-hairline)"
                  strokeWidth={mobileStroke}
                />
                <circle
                  cx={mobileSize / 2}
                  cy={mobileSize / 2}
                  r={mobileRadius}
                  fill="none"
                  stroke={
                    justCompletedCycle
                      ? 'var(--accent-milestone)'
                      : 'var(--accent-primary)'
                  }
                  strokeWidth={mobileStroke}
                  strokeLinecap="round"
                  strokeDasharray={mobileCirc}
                  strokeDashoffset={mobileDashOffset}
                  className="transition-[stroke-dashoffset,stroke] duration-150"
                />
              </svg>

              <div className="absolute inset-4 rounded-full flex flex-col items-center justify-center text-center">
                <div
                  data-testid="counter-display-mobile"
                  className="font-display flex items-baseline justify-center gap-0.5 tabular-nums leading-none"
                >
                  <span className="text-[36px] font-bold text-[var(--text-primary)]">
                    {currentCount}
                  </span>
                  <span className="text-xs font-semibold text-[var(--text-secondary)]">
                    /{targetCount === null ? '∞' : targetCount}
                  </span>
                </div>
                <span className="mt-1.5 text-[11px] font-semibold text-[var(--accent-primary)]">
                  {justCompletedCycle ? t('Bajarildi ✓') : t('Bosing +1')}
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Mobile Target & Abjad Sheet */}
      {showMobileTargetSheet && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t('Maqsad va Abjad sonini tanlash')}
          className="lg:hidden fixed inset-0 z-50 flex items-end bg-black/50 backdrop-blur-xs"
        >
          <div
            onClick={() => setShowMobileTargetSheet(false)}
            className="absolute inset-0"
            aria-hidden="true"
          />
          <div className="relative z-10 w-full rounded-t-3xl border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 pb-8 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                {t('Maqsad va Abjad adadi')}
              </h2>
              <button
                type="button"
                onClick={() => setShowMobileTargetSheet(false)}
                aria-label={t('Yopish')}
                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-xl border border-[var(--border-hairline)] text-[var(--text-secondary)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <TargetSelector
              targetCount={targetCount}
              script={script}
              onChangeTarget={(val) => {
                onChangeTarget(val);
                setShowMobileTargetSheet(false);
              }}
            />
          </div>
        </div>
      )}
    </>
  );
};
