'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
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

type RegisterCopy = {
  title: string;
  subtitle: string;
  username: string;
  name: string;
  email: string;
  password: string;
  submit: string;
  error: string;
  confirmEmail: string;
  switchToLogin: string;
  notAdmin: string;
};

type RegisterFormProps = {
  copy: RegisterCopy;
  onSwitchToLogin: () => void;
};

export function RegisterForm({ copy, onSwitchToLogin }: RegisterFormProps) {
  const router = useRouter();
  const { toast } = useToast();

  const [username, setUsername] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError(null);
    setInfo(null);

    const supabase = createClient();
    const trimmedUsername = username.trim();
    const trimmedName = name.trim() || trimmedUsername;

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            username: trimmedUsername,
            name: trimmedName,
          },
        },
      });
      if (signUpError) throw signUpError;

      const session = data.session;
      if (!session?.access_token) {
        setInfo(copy.confirmEmail);
        toast.success(es.toast.registerTitle, copy.confirmEmail);
        return;
      }

      // El trigger puede demorar un instante en crear el perfil.
      let claimed = false;
      for (let attempt = 0; attempt < 3 && !claimed; attempt += 1) {
        if (attempt > 0) {
          await new Promise((r) => setTimeout(r, 400 * attempt));
        }
        try {
          await claimFirstAdmin(session.access_token);
          claimed = true;
        } catch {
          // reintento
        }
      }

      const status = await getMeStatus(session.access_token);
      if (!status.ok || status.me.role !== 'admin') {
        await supabase.auth.signOut();
        setError(copy.notAdmin);
        toast.error(es.toast.errorTitle, copy.notAdmin);
        return;
      }

      toast.success(es.toast.registerTitle, es.toast.registerMessage);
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
          <span className="font-mono text-xs text-retro-muted">{copy.username}</span>
          <PixelInput
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            minLength={3}
            maxLength={32}
            autoComplete="username"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-mono text-xs text-retro-muted">{copy.name}</span>
          <PixelInput
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={80}
            autoComplete="name"
          />
        </label>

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
            autoComplete="new-password"
          />
        </label>

        {error ? (
          <p className="font-mono text-sm text-retro-red" role="alert">
            {error}
          </p>
        ) : null}
        {info ? (
          <p className="font-mono text-sm text-retro-muted" role="status">
            {info}
          </p>
        ) : null}

        <PixelButton type="submit" tone="green" disabled={pending}>
          {copy.submit}
        </PixelButton>

        <button
          type="button"
          className="font-mono text-sm text-retro-muted underline"
          onClick={onSwitchToLogin}
        >
          {copy.switchToLogin}
        </button>
      </PixelStack>
    </form>
  );
}
