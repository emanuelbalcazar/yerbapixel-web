'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  PixelButton,
  PixelInput,
  PixelPasswordInput,
  PixelStack,
  useToast,
} from '@pxlkit/ui-kit';
import { claimFirstAdmin, getMeStatus } from '@/lib/auth-api';
import { createClient } from '@/lib/supabase/client';
import es from '@/messages/es.json';

type LoginCopy = {
  title: string;
  subtitle: string;
  email: string;
  password: string;
  submit: string;
  error: string;
  banned: string;
  notAdmin: string;
  switchToRegister: string;
};

type LoginFormProps = {
  copy: LoginCopy;
  onSwitchToRegister?: () => void;
};

export function LoginForm({ copy, onSwitchToRegister }: LoginFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const bannedFlag = searchParams.get('banned') === '1';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(
    bannedFlag ? copy.banned : null,
  );
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (!bannedFlag) return;
    toast.error(es.toast.errorTitle, copy.banned);
    // Solo al montar con ?banned=1
    // eslint-disable-next-line react-hooks/exhaustive-deps -- toast una vez
  }, [bannedFlag]);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError(null);
    const supabase = createClient();

    try {
      const { error: signError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (signError) throw signError;

      const {
        data: { session },
      } = await supabase.auth.getSession();
      const token = session?.access_token;
      if (!token) {
        throw new Error(copy.error);
      }

      let status = await getMeStatus(token);
      if (status.ok && status.me.role !== 'admin') {
        try {
          await claimFirstAdmin(token);
          status = await getMeStatus(token);
        } catch {
          // Ya hay admin u otro error: sigue el chequeo de abajo.
        }
      }

      if (!status.ok || status.me.role !== 'admin') {
        await supabase.auth.signOut();
        const reason =
          status.ok === false && status.reason === 'banned'
            ? copy.banned
            : copy.notAdmin;
        setError(reason);
        toast.error(es.toast.errorTitle, reason);
        return;
      }

      toast.success(es.toast.loginTitle, es.toast.loginMessage);
      router.replace('/');
      router.refresh();
    } catch (err) {
      const message = err instanceof Error ? err.message : copy.error;
      setError(message);
      toast.error(es.toast.errorTitle, message);
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto w-full max-w-md">
      <PixelStack gap={4} align="stretch">
        <div>
          <h1 className="font-pixel text-lg text-retro-text">{copy.title}</h1>
          <p className="mt-1 font-mono text-sm text-retro-muted">{copy.subtitle}</p>
        </div>

        <label className="flex flex-col gap-1">
          <span className="font-mono text-xs text-retro-muted">{copy.email}</span>
          <PixelInput
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-mono text-xs text-retro-muted">{copy.password}</span>
          <PixelPasswordInput
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            autoComplete="current-password"
          />
        </label>

        {error ? (
          <p className="font-mono text-sm text-retro-red" role="alert">
            {error}
          </p>
        ) : null}

        <PixelButton type="submit" tone="green" disabled={pending}>
          {copy.submit}
        </PixelButton>

        {onSwitchToRegister ? (
          <button
            type="button"
            className="font-mono text-sm text-retro-muted underline"
            onClick={onSwitchToRegister}
          >
            {copy.switchToRegister}
          </button>
        ) : null}
      </PixelStack>
    </form>
  );
}
