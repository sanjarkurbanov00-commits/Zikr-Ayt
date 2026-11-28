import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, Download, Share, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';
import { formatUzbek, UzbekScript } from '../utils/uzbekScript';

interface PWAInstallButtonProps {
  script: UzbekScript;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  script,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const t = (text: string) => formatUzbek(text, script);

  useEffect(() => {
    if (!showGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowGuide(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showGuide]);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const ok = await install();
      if (ok) return;
    }
    setShowGuide(true);
  };

  const modalContent =
    showGuide && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-install-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
          >
            <div
              onClick={() => setShowGuide(false)}
              className="absolute inset-0"
              aria-hidden="true"
            />
            <div className="relative z-10 w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-2xl space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-primary-soft)] text-[var(--accent-primary)]">
                    <Smartphone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2
                      id="pwa-install-title"
                      className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]"
                    >
                      {t("Telefonga ilova qilib o'rnatish")}
                    </h2>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {t("Internetsiz (oflayn) ham to'liq ishlaydi")}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowGuide(false)}
                  aria-label={t('Yopish')}
                  className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-xl border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {isInstallable && (
                <button
                  type="button"
                  onClick={async () => {
                    const ok = await install();
                    if (ok) setShowGuide(false);
                  }}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--accent-primary)] text-sm font-bold text-white dark:text-[#0D1112] hover:bg-[var(--accent-primary-hover)] transition-colors cursor-pointer"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t("Hoziroq o'rnatish (1 bosish)")}</span>
                </button>
              )}

              <div className="space-y-3 text-sm text-[var(--text-secondary)]">
                {isIOS ? (
                  <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[var(--accent-primary)]">
                      <Share className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>iPhone / iPad (Safari)</span>
                    </div>
                    <ol className="list-decimal pl-4 space-y-1.5 text-xs sm:text-sm text-[var(--text-primary)]">
                      <li>
                        {t('Safari pastki qismidagi Ulashish')}{' '}
                        <span className="font-semibold">(Share)</span>{' '}
                        {t('tugmasini bosing.')}
                      </li>
                      <li>
                        {t('Pastga tushib')}{' '}
                        <span className="font-semibold">«Add to Home Screen»</span>{' '}
                        {t('bandini tanlang.')}
                      </li>
                      <li>
                        {t("O'ng yuqoridan")}{' '}
                        <span className="font-semibold">«Add»</span>{' '}
                        {t('tugmasini bosing.')}
                      </li>
                    </ol>
                  </div>
                ) : (
                  <>
                    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[var(--accent-primary)]">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Android (Chrome)</span>
                      </div>
                      <ol className="list-decimal pl-4 space-y-1.5 text-xs sm:text-sm text-[var(--text-primary)]">
                        <li>
                          {t("Brauzerning o'ng yuqori burchagidagi uch nuqta (⋮) menyusini bosing.")}
                        </li>
                        <li>
                          {t("«Ilovani o'rnatish»")}{' '}
                          <span className="font-semibold">(Install app)</span>{' '}
                          {t("yoki «Bosh ekranga qo'shish» ni tanlang.")}
                        </li>
                        <li>
                          {t("Tasdiqlang — ilova telefoningiz menyusida paydo bo'ladi.")}
                        </li>
                      </ol>
                    </div>

                    <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 space-y-1.5">
                      <div className="text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">
                        iPhone / iPad (Safari)
                      </div>
                      <p className="text-xs text-[var(--text-secondary)]">
                        Safari → {t('Ulashish')} (Share) → «Add to Home Screen»{' '}
                        {t("orqali o'rnating.")}
                      </p>
                    </div>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="w-full min-h-[44px] rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
              >
                {t('Tushunarli')}
              </button>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label={t("Ilovani telefonga o'rnatish")}
        data-testid="pwa-install-button"
        className="inline-flex min-h-[34px] items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-white dark:text-[#0D1112] hover:bg-[var(--accent-primary-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">{t("O'rnatish")}</span>
      </button>

      {modalContent}
    </>
  );
};

export const OfflineIndicator: React.FC<{ script: UzbekScript }> = ({
  script,
}) => {
  const isOnline = useOnlineStatus();
  const t = (text: string) => formatUzbek(text, script);

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="shrink-0 w-full border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 flex items-center justify-center gap-1.5 text-[11px] font-medium text-[var(--accent-milestone)] lg:w-auto lg:fixed lg:bottom-5 lg:left-5 lg:z-40 lg:rounded-xl lg:border lg:bg-[var(--bg-surface)]/95 lg:backdrop-blur-xs lg:px-3 lg:py-1.5 lg:text-xs lg:shadow-md whitespace-nowrap"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{t('Oflayn rejim — keshlangan zikrlar faol')}</span>
    </div>
  );
};
