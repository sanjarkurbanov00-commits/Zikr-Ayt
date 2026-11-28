import React, { useState } from 'react';
import {
  CheckCircle2,
  Link2,
  Plus,
  Sparkles,
  Target,
  Trash2,
} from 'lucide-react';
import { CURATED_DHIKRS } from '../data/dhikrLibrary';
import { DhikrChallenge } from '../types/dhikr';
import { computeChallengeMetrics, formatDateKey } from '../utils/tasbihLogic';
import { formatUzbek, UzbekScript } from '../utils/uzbekScript';

interface ChallengesViewProps {
  challenges: DhikrChallenge[];
  activeChallengeId: string | null;
  script: UzbekScript;
  onCreateChallenge: (challenge: DhikrChallenge) => void;
  onAddProgress: (challengeId: string, amount: number) => void;
  onSetActiveChallenge: (challengeId: string | null) => void;
  onDeleteChallenge: (challengeId: string) => void;
  onOpenTasbihWithDhikr: (dhikrId: string, challengeId: string) => void;
}

const STARTER_TEMPLATES = [
  {
    id: 'tpl-70k-istigfor',
    title: "10 kunda 70 000 Istig'for",
    dhikrId: 'rizq-ochuvchi-istigfor',
    targetTotal: 70000,
    durationDays: 10,
  },
  {
    id: 'tpl-4444-noriyya',
    title: '7 kunda 4 444 Salovoti Noriyya',
    dhikrId: 'salovoti-noriyya',
    targetTotal: 4444,
    durationDays: 7,
  },
  {
    id: 'tpl-100k-tasbeh',
    title: '30 kunda 100 000 Subhanalloh',
    dhikrId: 'dengiz-kopigi-tasbeh',
    targetTotal: 100000,
    durationDays: 30,
  },
];

export const ChallengesView: React.FC<ChallengesViewProps> = ({
  challenges,
  activeChallengeId,
  script,
  onCreateChallenge,
  onAddProgress,
  onSetActiveChallenge,
  onDeleteChallenge,
  onOpenTasbihWithDhikr,
}) => {
  const [title, setTitle] = useState('');
  const [targetTotal, setTargetTotal] = useState('70000');
  const [durationDays, setDurationDays] = useState('10');
  const [dhikrId, setDhikrId] = useState('rizq-ochuvchi-istigfor');
  const [formError, setFormError] = useState<string | null>(null);
  const [batchInputs, setBatchInputs] = useState<Record<string, string>>({});

  const t = (text: string) => formatUzbek(text, script);

  const createChallengeRecord = (params: {
    title: string;
    dhikrId: string;
    targetTotal: number;
    durationDays: number;
  }) => {
    const newChallenge: DhikrChallenge = {
      id: `ch-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: params.title,
      dhikrId: params.dhikrId,
      targetTotal: params.targetTotal,
      completedTotal: 0,
      durationDays: params.durationDays,
      startDateKey: formatDateKey(new Date()),
      dailyLog: {},
      isCompleted: false,
    };
    onCreateChallenge(newChallenge);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedTarget = parseInt(targetTotal, 10);
    const parsedDays = parseInt(durationDays, 10);
    const cleanTitle = title.trim();

    if (!cleanTitle) {
      setFormError(t('Chellenj nomini kiriting.'));
      return;
    }
    if (Number.isNaN(parsedTarget) || parsedTarget < 10 || parsedTarget > 1000000) {
      setFormError(t("Maqsad soni 10 dan 1 000 000 gacha bo'lishi kerak."));
      return;
    }
    if (Number.isNaN(parsedDays) || parsedDays < 1 || parsedDays > 365) {
      setFormError(t("Kunlar soni 1 dan 365 gacha bo'lishi kerak."));
      return;
    }

    setFormError(null);
    createChallengeRecord({
      title: cleanTitle,
      dhikrId,
      targetTotal: parsedTarget,
      durationDays: parsedDays,
    });
    setTitle('');
  };

  const handleCustomBatchSubmit = (challengeId: string) => {
    const raw = batchInputs[challengeId] ?? '';
    const amount = parseInt(raw, 10);
    if (Number.isNaN(amount) || amount < 1 || amount > 100000) return;
    onAddProgress(challengeId, amount);
    setBatchInputs((prev) => ({ ...prev, [challengeId]: '' }));
  };

  return (
    <div
      data-testid="challenges-view"
      className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-8 space-y-6"
    >
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--accent-primary)]">
            {t('Shaxsiy marra va intizom')}
          </span>
          <h1 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            {t("Zikr Chellenjlari")}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            {t("Ko'p kunlik katta zikr maqsadlarini belgilang va asosiy tasbehga bog'lang.")}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Starter Templates + Custom Challenge Form */}
        <div className="lg:col-span-5 space-y-5">
          {/* Quick Starter Templates */}
          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-primary)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('Tayyor chellenjlar')}</span>
            </div>

            <div className="space-y-2">
              {STARTER_TEMPLATES.map((tpl) => {
                const dailyPace = Math.ceil(tpl.targetTotal / tpl.durationDays);
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    data-testid={`template-${tpl.id}`}
                    onClick={() =>
                      createChallengeRecord({
                        title: tpl.title,
                        dhikrId: tpl.dhikrId,
                        targetTotal: tpl.targetTotal,
                        durationDays: tpl.durationDays,
                      })
                    }
                    className="w-full text-left rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 hover:bg-[var(--bg-subtle)] transition-colors flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[var(--text-primary)] truncate">
                        {t(tpl.title)}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)] tabular-nums">
                        {t(`Kunlik me'yor: ${dailyPace.toLocaleString('en-US')} / kun`)}
                      </div>
                    </div>
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Custom Challenge Form */}
          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
            <h2 className="text-sm font-bold text-[var(--text-primary)]">
              {t('Yangi chellenj yaratish')}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label
                  htmlFor="challenge-title-input"
                  className="block text-xs font-semibold text-[var(--text-secondary)] mb-1"
                >
                  {t('Chellenj nomi')}
                </label>
                <input
                  id="challenge-title-input"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={t("Masalan: 10 kunda 70 000 Istig'for")}
                  data-testid="challenge-title-input"
                  className="w-full min-h-[42px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent-primary)] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="challenge-target-input"
                    className="block text-xs font-semibold text-[var(--text-secondary)] mb-1"
                  >
                    {t('Jami maqsad')}
                  </label>
                  <input
                    id="challenge-target-input"
                    type="number"
                    min={10}
                    max={1000000}
                    value={targetTotal}
                    onChange={(e) => setTargetTotal(e.target.value)}
                    data-testid="challenge-target-input"
                    className="w-full min-h-[42px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm font-semibold tabular-nums text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="challenge-days-input"
                    className="block text-xs font-semibold text-[var(--text-secondary)] mb-1"
                  >
                    {t('Kunlar soni')}
                  </label>
                  <input
                    id="challenge-days-input"
                    type="number"
                    min={1}
                    max={365}
                    value={durationDays}
                    onChange={(e) => setDurationDays(e.target.value)}
                    data-testid="challenge-days-input"
                    className="w-full min-h-[42px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm font-semibold tabular-nums text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="challenge-dhikr-select"
                  className="block text-xs font-semibold text-[var(--text-secondary)] mb-1"
                >
                  {t("Bog'langan zikr")}
                </label>
                <select
                  id="challenge-dhikr-select"
                  value={dhikrId}
                  onChange={(e) => setDhikrId(e.target.value)}
                  className="w-full min-h-[42px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                >
                  {CURATED_DHIKRS.map((item) => (
                    <option key={item.id} value={item.id}>
                      #{item.number} · {t(item.title)}
                    </option>
                  ))}
                </select>
              </div>

              {formError && (
                <p className="text-xs font-medium text-red-600 dark:text-red-400">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                data-testid="create-challenge-submit"
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] text-sm font-semibold text-white dark:text-[#0B0F0E] hover:bg-[var(--accent-primary-hover)] transition-colors cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>{t('Chellenjni boshlash')}</span>
              </button>
            </form>
          </section>
        </div>

        {/* Right: Active & Saved Challenges List */}
        <div className="lg:col-span-7 space-y-4">
          {challenges.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center space-y-2">
              <Target
                className="mx-auto h-8 w-8 text-[var(--text-secondary)]"
                aria-hidden="true"
              />
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                {t("Hozircha faol chellenj yo'q")}
              </h2>
              <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
                {t("Chap tarafdagi tayyor andozalardan birini tanlang yoki o'zingiz uchun yangi maqsad yarating.")}
              </p>
            </div>
          ) : (
            challenges.map((challenge) => {
              const metrics = computeChallengeMetrics(challenge);
              const linkedDhikr = CURATED_DHIKRS.find(
                (d) => d.id === challenge.dhikrId
              );
              const isActive = activeChallengeId === challenge.id;

              return (
                <article
                  key={challenge.id}
                  data-testid={`challenge-card-${challenge.id}`}
                  className={`rounded-2xl border bg-[var(--bg-surface)] p-5 space-y-4 ${
                    isActive
                      ? 'border-[var(--accent-primary)]'
                      : 'border-[var(--border-hairline)]'
                  }`}
                >
                  {/* Top Row */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        {challenge.isCompleted ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-milestone)]">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t('Yakunlandi')}</span>
                          </span>
                        ) : (
                          <span className="font-semibold text-[var(--accent-primary)] tabular-nums">
                            {t(`${metrics.daysElapsed} / ${challenge.durationDays}-kun`)}
                          </span>
                        )}
                        <span aria-hidden="true" className="text-[var(--text-secondary)]">
                          ·
                        </span>
                        <span className="text-[var(--text-secondary)] truncate">
                          {linkedDhikr ? t(linkedDhikr.title) : ''}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                        {t(challenge.title)}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => onDeleteChallenge(challenge.id)}
                      aria-label={t("Chellenjni o'chirish")}
                      className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-xl border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-red-600 dark:hover:text-red-400 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Progress Bar */}
                  <div className="space-y-1.5">
                    <div className="flex items-baseline justify-between text-xs tabular-nums">
                      <span className="font-bold text-[var(--text-primary)]">
                        {challenge.completedTotal.toLocaleString('en-US')} /{' '}
                        {challenge.targetTotal.toLocaleString('en-US')}
                      </span>
                      <span className="font-semibold text-[var(--accent-primary)]">
                        {metrics.percentComplete.toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          challenge.isCompleted
                            ? 'bg-[var(--accent-milestone)]'
                            : 'bg-[var(--accent-primary)]'
                        }`}
                        style={{ width: `${metrics.percentComplete}%` }}
                      />
                    </div>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                    <div className="rounded-xl bg-[var(--bg-canvas)] px-2.5 py-2 border border-[var(--border-hairline)]">
                      <div className="text-[11px] text-[var(--text-secondary)]">
                        {t('Qoldi')}
                      </div>
                      <div
                        data-testid="challenge-remaining"
                        className="mt-0.5 text-sm font-bold text-[var(--text-primary)] tabular-nums"
                      >
                        {metrics.remainingTotal.toLocaleString('en-US')}
                      </div>
                    </div>

                    <div className="rounded-xl bg-[var(--bg-canvas)] px-2.5 py-2 border border-[var(--border-hairline)]">
                      <div className="text-[11px] text-[var(--text-secondary)]">
                        {t("Kunlik me'yor")}
                      </div>
                      <div
                        data-testid="challenge-daily-pace"
                        className="mt-0.5 text-sm font-bold text-[var(--accent-primary)] tabular-nums"
                      >
                        {metrics.dailyTargetPace.toLocaleString('en-US')}
                      </div>
                    </div>

                    <div className="rounded-xl bg-[var(--bg-canvas)] px-2.5 py-2 border border-[var(--border-hairline)]">
                      <div className="text-[11px] text-[var(--text-secondary)]">
                        {t('Bugun')}
                      </div>
                      <div className="mt-0.5 text-sm font-bold text-[var(--text-primary)] tabular-nums">
                        {metrics.todayCount.toLocaleString('en-US')}
                      </div>
                    </div>
                  </div>

                  {/* Quick Batch Logging & Tasbih Link */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-hairline)]">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {[1, 33, 100, 1000].map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => onAddProgress(challenge.id, amt)}
                          data-testid={`challenge-add-${amt}`}
                          className="min-h-[34px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 text-xs font-semibold tabular-nums text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
                        >
                          +{amt}
                        </button>
                      ))}

                      <div className="inline-flex items-center gap-1">
                        <input
                          type="number"
                          min={1}
                          max={100000}
                          placeholder={t('Son')}
                          value={batchInputs[challenge.id] ?? ''}
                          onChange={(e) =>
                            setBatchInputs((prev) => ({
                              ...prev,
                              [challenge.id]: e.target.value,
                            }))
                          }
                          className="w-18 min-h-[34px] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 text-xs tabular-nums text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleCustomBatchSubmit(challenge.id)}
                          className="min-h-[34px] rounded-lg bg-[var(--bg-subtle)] px-2.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--border-hairline)] cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {isActive && (
                        <button
                          type="button"
                          onClick={() => onSetActiveChallenge(null)}
                          title={t("Asosiy tasbehdan uzish")}
                          className="min-h-[36px] inline-flex items-center gap-1 rounded-xl border border-[var(--accent-primary)]/40 bg-[var(--accent-primary-soft)] px-2.5 text-xs font-semibold text-[var(--accent-primary)] hover:opacity-80 transition-opacity cursor-pointer"
                        >
                          <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t("Faol")}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          onOpenTasbihWithDhikr(challenge.dhikrId, challenge.id)
                        }
                        data-testid="challenge-link-tasbih"
                        className="min-h-[36px] inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] px-3 text-xs font-semibold text-white dark:text-[#0B0F0E] transition-colors cursor-pointer"
                      >
                        <span>{t("Tasbehda o'qish")}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
