import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AdhkarDrawer } from './components/AdhkarDrawer';
import { ChallengesView } from './components/ChallengesView';
import { PrecisionCounter } from './components/PrecisionCounter';
import { OfflineIndicator } from './components/PWAInstallButton';
import { ReadingStage } from './components/ReadingStage';
import { StatsView } from './components/StatsView';
import { TopBar } from './components/TopBar';
import { CURATED_DHIKRS } from './data/dhikrLibrary';
import {
  AppTab,
  DhikrChallenge,
  DhikrItem,
  TargetCount,
  TasbihPersistedState,
} from './types/dhikr';
import {
  playBeadClick,
  playCycleComplete,
  triggerHaptic,
} from './utils/audioHaptics';
import {
  addChallengeProgress,
  formatDateKey,
  getDhikrProgress,
  incrementTasbihCounter,
  recordCompletedDhikrToday,
  recordDailyIncrement,
  STORAGE_KEY,
} from './utils/tasbihLogic';
import { UzbekScript } from './utils/uzbekScript';

const DEFAULT_STATE: TasbihPersistedState = {
  activeDhikrId: CURATED_DHIKRS[0].id,
  progressByDhikrId: {},
  soundEnabled: true,
  vibrationEnabled: true,
  theme: 'light',
  script: 'lotin',
  history: {},
  completedByDate: {},
  challenges: [],
  activeChallengeId: null,
};

function loadInitialState(): TasbihPersistedState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<TasbihPersistedState>;
    return {
      activeDhikrId:
        typeof parsed.activeDhikrId === 'string' &&
        CURATED_DHIKRS.some((d) => d.id === parsed.activeDhikrId)
          ? parsed.activeDhikrId
          : DEFAULT_STATE.activeDhikrId,
      progressByDhikrId:
        parsed.progressByDhikrId &&
        typeof parsed.progressByDhikrId === 'object'
          ? parsed.progressByDhikrId
          : {},
      soundEnabled:
        typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      vibrationEnabled:
        typeof parsed.vibrationEnabled === 'boolean'
          ? parsed.vibrationEnabled
          : true,
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      script: parsed.script === 'kirill' ? 'kirill' : 'lotin',
      history:
        parsed.history && typeof parsed.history === 'object'
          ? parsed.history
          : {},
      completedByDate:
        parsed.completedByDate && typeof parsed.completedByDate === 'object'
          ? parsed.completedByDate
          : {},
      challenges: Array.isArray(parsed.challenges) ? parsed.challenges : [],
      activeChallengeId:
        typeof parsed.activeChallengeId === 'string'
          ? parsed.activeChallengeId
          : null,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<TasbihPersistedState>(loadInitialState);
  const [activeTab, setActiveTab] = useState<AppTab>('tasbih');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [justCompletedCycle, setJustCompletedCycle] = useState(false);
  const cycleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute(
        'content',
        state.theme === 'dark' ? '#0D1112' : '#EEF1EE'
      );
    }
  }, [state.theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const activeDhikrIndex = useMemo(() => {
    const idx = CURATED_DHIKRS.findIndex((d) => d.id === state.activeDhikrId);
    return idx >= 0 ? idx : 0;
  }, [state.activeDhikrId]);

  const activeDhikr = CURATED_DHIKRS[activeDhikrIndex];
  const activeProgress = useMemo(
    () => getDhikrProgress(state.progressByDhikrId, activeDhikr),
    [state.progressByDhikrId, activeDhikr]
  );

  const todayKey = formatDateKey(new Date());
  const todayTotal = state.history[todayKey]?.count ?? 0;
  const completedTodayIds = state.completedByDate[todayKey] ?? [];
  const isActiveCompletedToday = completedTodayIds.includes(activeDhikr.id);

  const activeChallenge = useMemo(
    () =>
      state.challenges.find((c) => c.id === state.activeChallengeId) ?? null,
    [state.challenges, state.activeChallengeId]
  );

  const activeChallengesCount = useMemo(
    () => state.challenges.filter((c) => !c.isCompleted).length,
    [state.challenges]
  );

  const handleTap = useCallback(() => {
    let completedNow = false;

    setState((prev) => {
      const dhikr =
        CURATED_DHIKRS.find((d) => d.id === prev.activeDhikrId) ??
        CURATED_DHIKRS[0];
      const currentEntry = getDhikrProgress(prev.progressByDhikrId, dhikr);
      const { nextCount, nextCycles, cycleCompleted } = incrementTasbihCounter(
        currentEntry.count,
        currentEntry.targetCount,
        currentEntry.cycles
      );
      completedNow = cycleCompleted;
      const key = formatDateKey(new Date());

      const nextProgressByDhikrId = {
        ...prev.progressByDhikrId,
        [dhikr.id]: {
          count: nextCount,
          cycles: nextCycles,
          targetCount: currentEntry.targetCount,
          lastUpdated: new Date().toISOString(),
        },
      };

      const nextHistory = recordDailyIncrement(
        prev.history,
        key,
        1,
        cycleCompleted ? 1 : 0,
        dhikr.category
      );
      const nextCompleted = cycleCompleted
        ? recordCompletedDhikrToday(prev.completedByDate, key, dhikr.id)
        : prev.completedByDate;

      const nextChallenges = prev.challenges.map((ch) => {
        if (ch.id === prev.activeChallengeId && ch.dhikrId === dhikr.id) {
          return addChallengeProgress(ch, 1, key);
        }
        return ch;
      });

      return {
        ...prev,
        progressByDhikrId: nextProgressByDhikrId,
        history: nextHistory,
        completedByDate: nextCompleted,
        challenges: nextChallenges,
      };
    });

    if (state.soundEnabled) {
      if (completedNow) {
        playCycleComplete();
      } else {
        playBeadClick();
      }
    }

    if (state.vibrationEnabled) {
      triggerHaptic(completedNow ? 'complete' : 'tap');
    }

    if (completedNow) {
      setJustCompletedCycle(true);
      if (cycleTimerRef.current) {
        window.clearTimeout(cycleTimerRef.current);
      }
      cycleTimerRef.current = window.setTimeout(() => {
        setJustCompletedCycle(false);
      }, 2200);
    } else {
      setJustCompletedCycle(false);
    }
  }, [state.soundEnabled, state.vibrationEnabled]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isDrawerOpen) {
        setIsDrawerOpen(false);
        return;
      }

      if (e.code === 'Space' && !isDrawerOpen && activeTab === 'tasbih') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (
          tag === 'INPUT' ||
          tag === 'TEXTAREA' ||
          tag === 'SELECT' ||
          tag === 'BUTTON'
        ) {
          return;
        }
        e.preventDefault();
        handleTap();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleTap, isDrawerOpen, activeTab]);

  const handleSelectDhikr = (item: DhikrItem) => {
    setJustCompletedCycle(false);
    setActiveTab('tasbih');
    setState((prev) => ({
      ...prev,
      activeDhikrId: item.id,
    }));
  };

  const handlePrevDhikr = () => {
    const prevIdx =
      (activeDhikrIndex - 1 + CURATED_DHIKRS.length) % CURATED_DHIKRS.length;
    handleSelectDhikr(CURATED_DHIKRS[prevIdx]);
  };

  const handleNextDhikr = () => {
    const nextIdx = (activeDhikrIndex + 1) % CURATED_DHIKRS.length;
    handleSelectDhikr(CURATED_DHIKRS[nextIdx]);
  };

  const handleChangeTarget = (target: TargetCount) => {
    setJustCompletedCycle(false);
    setState((prev) => {
      const dhikr =
        CURATED_DHIKRS.find((d) => d.id === prev.activeDhikrId) ??
        CURATED_DHIKRS[0];
      const currentEntry = getDhikrProgress(prev.progressByDhikrId, dhikr);
      const nextCount =
        target !== null && currentEntry.count > target
          ? 0
          : currentEntry.count;

      return {
        ...prev,
        progressByDhikrId: {
          ...prev.progressByDhikrId,
          [dhikr.id]: {
            ...currentEntry,
            count: nextCount,
            targetCount: target,
            lastUpdated: new Date().toISOString(),
          },
        },
      };
    });
  };

  const handleReset = () => {
    setJustCompletedCycle(false);
    setState((prev) => {
      const dhikr =
        CURATED_DHIKRS.find((d) => d.id === prev.activeDhikrId) ??
        CURATED_DHIKRS[0];
      const currentEntry = getDhikrProgress(prev.progressByDhikrId, dhikr);

      return {
        ...prev,
        progressByDhikrId: {
          ...prev.progressByDhikrId,
          [dhikr.id]: {
            ...currentEntry,
            count: 0,
            cycles: 0,
            lastUpdated: new Date().toISOString(),
          },
        },
      };
    });
  };

  const handleCreateChallenge = (challenge: DhikrChallenge) => {
    setState((prev) => ({
      ...prev,
      challenges: [challenge, ...prev.challenges],
      activeChallengeId: challenge.id,
    }));
  };

  const handleAddChallengeProgress = (challengeId: string, amount: number) => {
    const key = formatDateKey(new Date());
    setState((prev) => {
      const targetChallenge = prev.challenges.find((c) => c.id === challengeId);
      const linkedDhikr = CURATED_DHIKRS.find(
        (d) => d.id === targetChallenge?.dhikrId
      );

      return {
        ...prev,
        challenges: prev.challenges.map((ch) =>
          ch.id === challengeId ? addChallengeProgress(ch, amount, key) : ch
        ),
        history: recordDailyIncrement(
          prev.history,
          key,
          amount,
          0,
          linkedDhikr?.category
        ),
      };
    });
  };

  const handleDeleteChallenge = (challengeId: string) => {
    setState((prev) => ({
      ...prev,
      challenges: prev.challenges.filter((c) => c.id !== challengeId),
      activeChallengeId:
        prev.activeChallengeId === challengeId ? null : prev.activeChallengeId,
    }));
  };

  const handleOpenTasbihWithDhikr = (dhikrId: string, challengeId: string) => {
    setState((prev) => ({
      ...prev,
      activeDhikrId: dhikrId,
      activeChallengeId: challengeId,
    }));
    setActiveTab('tasbih');
  };

  const handleChangeScript = (script: UzbekScript) => {
    setState((prev) => ({ ...prev, script }));
  };

  const handleToggleFeedback = () => {
    setState((prev) => {
      const next = !(prev.soundEnabled || prev.vibrationEnabled);
      return {
        ...prev,
        soundEnabled: next,
        vibrationEnabled: next,
      };
    });
  };

  return (
    <div
      className={`${
        activeTab === 'tasbih'
          ? 'h-[100dvh] lg:h-auto lg:min-h-[100dvh] overflow-hidden lg:overflow-visible'
          : 'min-h-[100dvh]'
      } flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200`}
    >
      <TopBar
        activeTab={activeTab}
        totalItems={CURATED_DHIKRS.length}
        completedTodayCount={completedTodayIds.length}
        activeChallengesCount={activeChallengesCount}
        script={state.script}
        theme={state.theme}
        soundEnabled={state.soundEnabled}
        vibrationEnabled={state.vibrationEnabled}
        onChangeTab={setActiveTab}
        onOpenDrawer={() => setIsDrawerOpen(true)}
        onChangeScript={handleChangeScript}
        onToggleFeedback={handleToggleFeedback}
        onToggleTheme={() =>
          setState((prev) => ({
            ...prev,
            theme: prev.theme === 'dark' ? 'light' : 'dark',
          }))
        }
      />

      <OfflineIndicator script={state.script} />

      <main
        className={
          activeTab === 'tasbih'
            ? 'flex-1 min-h-0 flex flex-col lg:block'
            : 'flex-1'
        }
      >
        {activeTab === 'tasbih' && (
          <div className="flex-1 min-h-0 flex flex-col lg:block lg:mx-auto lg:max-w-6xl lg:px-6 lg:py-8">
            <div className="flex-1 min-h-0 flex flex-col lg:grid lg:grid-cols-12 lg:gap-10 lg:items-start">
              <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6 lg:overflow-visible lg:p-0 lg:col-span-8">
                <ReadingStage
                  dhikr={activeDhikr}
                  script={state.script}
                  isCompletedToday={isActiveCompletedToday}
                  totalItems={CURATED_DHIKRS.length}
                  onPrevDhikr={handlePrevDhikr}
                  onNextDhikr={handleNextDhikr}
                />
              </div>

              <div className="shrink-0 lg:col-span-4">
                <PrecisionCounter
                  currentCount={activeProgress.count}
                  targetCount={activeProgress.targetCount}
                  cycles={activeProgress.cycles}
                  todayTotal={todayTotal}
                  justCompletedCycle={justCompletedCycle}
                  activeChallenge={activeChallenge}
                  script={state.script}
                  onTap={handleTap}
                  onChangeTarget={handleChangeTarget}
                  onReset={handleReset}
                  onOpenChallenges={() => setActiveTab('challenges')}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'challenges' && (
          <ChallengesView
            challenges={state.challenges}
            activeChallengeId={state.activeChallengeId}
            script={state.script}
            onCreateChallenge={handleCreateChallenge}
            onAddProgress={handleAddChallengeProgress}
            onSetActiveChallenge={(id) =>
              setState((prev) => ({ ...prev, activeChallengeId: id }))
            }
            onDeleteChallenge={handleDeleteChallenge}
            onOpenTasbihWithDhikr={handleOpenTasbihWithDhikr}
          />
        )}

        {activeTab === 'stats' && (
          <StatsView
            history={state.history}
            completedByDate={state.completedByDate}
            script={state.script}
          />
        )}
      </main>

      <AdhkarDrawer
        isOpen={isDrawerOpen}
        items={CURATED_DHIKRS}
        activeDhikrId={activeDhikr.id}
        completedTodayIds={completedTodayIds}
        progressByDhikrId={state.progressByDhikrId}
        script={state.script}
        onClose={() => setIsDrawerOpen(false)}
        onSelectDhikr={handleSelectDhikr}
      />
    </div>
  );
}
