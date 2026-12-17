'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { PixelButton, useToast } from '@pxlkit/ui-kit';
import { Close, Lock } from '@pxlkit/ui';
import { Helmet } from '@pxlkit/gamification';
import { getMeStatus } from '@/lib/auth-api';
import { createClient } from '@/lib/supabase/client';
import { PxlIcon } from '@/components/shared/pxl-icon';
import es from '@/messages/es.json';

type AuthNavProps = {
  loginLabel: string;
  logoutLabel: string;
  profileLabel: string;
  adminLabel: string;
  /** Variante compacta para el menú mobile. */
  mobile?: boolean;
  onNavigate?: () => void;
};

type SessionState = {
  ready: boolean;
  signedIn: boolean;
};

/** Sin sesión: Entrar. Con sesión admin: Admin / Perfil / Salir. */
export function AuthNav({
  loginLabel,
  logoutLabel,
  profileLabel,
  adminLabel,
  mobile = false,
  onNavigate,
}: AuthNavProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [state, setState] = useState<SessionState>({
    ready: false,
    signedIn: false,
  });

  useEffect(() => {
    const supabase = createClient();

    async function refresh() {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session?.access_token) {
        setState({ ready: true, signedIn: false });
        return;
      }

      const status = await getMeStatus(session.access_token);
      if (!status.ok || status.me.role !== 'admin') {
        setState({ ready: true, signedIn: false });
        return;
      }

      setState({ ready: true, signedIn: true });
    }

    void refresh();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      void refresh();
    });
    return () => subscription.unsubscribe();
  }, []);

  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    toast.info(es.toast.logoutTitle, es.toast.logoutMessage);
    onNavigate?.();
    router.replace('/');
    router.refresh();
  }

  if (!state.ready) {
    return null;
  }

  if (!state.signedIn) {
    if (mobile) {
      return (
        <Link
          href="/login"
          className="inline-flex items-center gap-2 font-mono text-sm text-retro-muted"
          onClick={onNavigate}
        >
          <PxlIcon icon={Lock} size={14} className="shrink-0" />
          {loginLabel}
        </Link>
      );
    }

    return (
      <div className="flex items-center border-l border-retro-border/50 pl-3">
        <PixelButton tone="neutral" variant="outline" size="sm" asChild>
          <Link href="/login" className="inline-flex items-center gap-2">
            <PxlIcon icon={Lock} size={14} className="shrink-0" />
            {loginLabel}
          </Link>
        </PixelButton>
      </div>
    );
  }

  if (mobile) {
    return (
      <>
        <Link
          href="/perfil"
          className="inline-flex items-center gap-2 font-mono text-sm text-retro-muted"
          onClick={onNavigate}
        >
          <PxlIcon icon={Helmet} size={14} className="shrink-0" />
          {profileLabel}
        </Link>
        <Link
          href="/admin"
          className="font-mono text-sm text-retro-muted"
          onClick={onNavigate}
        >
          {adminLabel}
        </Link>
        <button
          type="button"
          className="inline-flex items-center gap-2 text-left font-mono text-sm text-retro-red"
          onClick={() => void logout()}
        >
          <PxlIcon icon={Close} size={14} className="shrink-0" />
          {logoutLabel}
        </button>
      </>
    );
  }

  return (
    <div className="flex items-center gap-2 border-l border-retro-border/50 pl-3">
      <PixelButton tone="neutral" variant="ghost" size="sm" asChild>
        <Link href="/admin">{adminLabel}</Link>
      </PixelButton>
      <PixelButton tone="neutral" variant="ghost" size="sm" asChild>
        <Link href="/perfil" className="inline-flex items-center gap-2">
          <PxlIcon icon={Helmet} size={14} className="shrink-0" />
          {profileLabel}
        </Link>
      </PixelButton>
      <PixelButton
        type="button"
        tone="red"
        variant="outline"
        size="sm"
        onClick={() => void logout()}
      >
        <span className="inline-flex items-center gap-2">
          <PxlIcon icon={Close} size={14} className="shrink-0" />
          {logoutLabel}
        </span>
      </PixelButton>
    </div>
  );
}
