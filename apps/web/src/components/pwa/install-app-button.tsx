'use client';

import { useCallback, useEffect, useState, useSyncExternalStore } from 'react';
import { PixelButton } from '@pxlkit/ui-kit';
import { Close, Download } from '@pxlkit/ui';
import { PxlIcon } from '@/components/shared/pxl-icon';

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

type InstallAppButtonProps = {
  installLabel: string;
  installAria: string;
  iosTitle: string;
  iosSteps: string;
  manualTitle: string;
  manualSteps: string;
  closeLabel: string;
  className?: string;
  /** En el menú móvil: botón a ancho completo. */
  fullWidth?: boolean;
  /** Solo ícono (header desktop apretado). */
  iconOnly?: boolean;
};

function isStandaloneDisplay(): boolean {
  if (window.matchMedia('(display-mode: standalone)').matches) return true;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return nav.standalone === true;
}

function isIosDevice(): boolean {
  const ua = window.navigator.userAgent;
  if (/iphone|ipad|ipod/i.test(ua)) return true;
  return (
    window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1
  );
}

function subscribeStandalone(onStoreChange: () => void): () => void {
  const mq = window.matchMedia('(display-mode: standalone)');
  mq.addEventListener('change', onStoreChange);
  return () => mq.removeEventListener('change', onStoreChange);
}

function subscribeIos(): () => void {
  return () => {};
}

/** CTA para instalar la PWA del portal (prompt nativo, iOS o guía manual). */
export function InstallAppButton({
  installLabel,
  installAria,
  iosTitle,
  iosSteps,
  manualTitle,
  manualSteps,
  closeLabel,
  className,
  fullWidth = false,
  iconOnly = false,
}: InstallAppButtonProps) {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [hintOpen, setHintOpen] = useState(false);
  const [installedOverride, setInstalledOverride] = useState(false);

  const installedDisplay = useSyncExternalStore(
    subscribeStandalone,
    isStandaloneDisplay,
    () => false,
  );
  const ios = useSyncExternalStore(subscribeIos, isIosDevice, () => false);
  const installed = installedDisplay || installedOverride;

  useEffect(() => {
    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalledOverride(true);
      setDeferred(null);
      setHintOpen(false);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const onInstallClick = useCallback(async () => {
    if (deferred) {
      await deferred.prompt();
      const choice = await deferred.userChoice;
      if (choice.outcome === 'accepted') {
        setInstalledOverride(true);
      }
      setDeferred(null);
      return;
    }
    setHintOpen((open) => !open);
  }, [deferred]);

  if (installed) return null;

  const hintTitle = ios ? iosTitle : manualTitle;
  const hintSteps = ios ? iosSteps : manualSteps;

  return (
    <div className={`relative shrink-0 ${className ?? ''}`}>
      <PixelButton
        type="button"
        tone="neutral"
        variant="outline"
        size="sm"
        aria-label={installAria}
        title={installLabel}
        aria-expanded={hintOpen}
        className={fullWidth ? 'w-full' : undefined}
        onClick={() => {
          void onInstallClick();
        }}
      >
        <span className="inline-flex items-center gap-2">
          <PxlIcon icon={Download} size={14} className="shrink-0" />
          {iconOnly ? <span className="sr-only">{installLabel}</span> : installLabel}
        </span>
      </PixelButton>

      {hintOpen ? (
        <div
          className={`absolute z-50 mt-2 w-64 rounded-md border border-retro-border/60 bg-retro-surface px-3 py-2 shadow-lg ${
            fullWidth ? 'left-0 right-0 w-full max-w-none' : 'right-0'
          }`}
          role="status"
        >
          <div className="mb-2 flex items-start justify-between gap-2">
            <p className="font-pixel text-xs text-retro-text">{hintTitle}</p>
            <button
              type="button"
              className="inline-flex text-retro-muted transition-colors hover:text-retro-text"
              aria-label={closeLabel}
              onClick={() => setHintOpen(false)}
            >
              <PxlIcon icon={Close} size={12} />
            </button>
          </div>
          <p className="font-mono text-xs leading-relaxed text-retro-muted">{hintSteps}</p>
        </div>
      ) : null}
    </div>
  );
}
