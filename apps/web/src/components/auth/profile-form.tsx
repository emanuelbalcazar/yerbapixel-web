'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useId, useRef, useState } from 'react';
import {
  PixelBadge,
  PixelButton,
  PixelPasswordInput,
  PixelStack,
  PixelTextarea,
  useToast,
} from '@pxlkit/ui-kit';
import { Close, Lock, Upload } from '@pxlkit/ui';
import { Helmet, Scroll } from '@pxlkit/gamification';
import { updateMe, type MeProfile } from '@/lib/auth-api';
import {
  PASSWORD_MIN_LENGTH,
  validatePasswordChange,
} from '@/lib/password';
import { createClient } from '@/lib/supabase/client';
import { PxlIcon } from '@/components/shared/pxl-icon';
import es from '@/messages/es.json';

type ProfileCopy = {
  title: string;
  role: string;
  roleAdmin: string;
  roleUser: string;
  name: string;
  username: string;
  description: string;
  descriptionHint: string;
  avatar: string;
  avatarChange: string;
  avatarHint: string;
  save: string;
  saved: string;
  passwordSection: string;
  newPassword: string;
  confirmPassword: string;
  passwordHint: string;
  passwordSave: string;
  passwordSaved: string;
  passwordMismatch: string;
  passwordTooShort: string;
  passwordNeedLetter: string;
  passwordNeedDigit: string;
  error: string;
  logout: string;
};

type ProfileFormProps = {
  copy: ProfileCopy;
  initial: MeProfile;
  accessToken: string;
};

const panelClass =
  'rounded-md border border-retro-border/70 bg-gradient-to-br from-retro-surface/50 to-retro-bg px-4 py-5 sm:px-5 sm:py-6';

/** Path en el bucket si la URL es del avatar de este usuario. */
function avatarObjectPath(url: string | null, userId: string): string | null {
  if (!url) return null;
  try {
    const { pathname } = new URL(url);
    const marker = '/object/public/avatars/';
    const index = pathname.indexOf(marker);
    if (index < 0) return null;
    const objectPath = decodeURIComponent(pathname.slice(index + marker.length));
    if (!objectPath.startsWith(`${userId}/`)) return null;
    return objectPath;
  } catch {
    return null;
  }
}

export function ProfileForm({ copy, initial, accessToken }: ProfileFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const fileInputId = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [profile, setProfile] = useState(initial);
  const [description, setDescription] = useState(initial.description ?? '');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  async function saveProfile(event: React.FormEvent) {
    event.preventDefault();
    setPending(true);
    setError(null);
    setMessage(null);
    try {
      const updated = await updateMe(accessToken, {
        description: description.trim() || null,
      });
      setProfile(updated);
      setMessage(copy.saved);
      toast.success(es.toast.savedTitle, es.toast.savedMessage);
      router.refresh();
    } catch (err) {
      const message = err instanceof Error ? err.message : copy.error;
      setError(message);
      toast.error(es.toast.errorTitle, message);
    } finally {
      setPending(false);
    }
  }

  async function onAvatarChange(file: File | null) {
    if (!file) return;
    setPending(true);
    setError(null);
    setMessage(null);
    const supabase = createClient();
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase();
    // Path único: misma URL + CDN de Storage no refresca el upsert.
    const path = `${profile.id}/${Date.now()}.${ext}`;
    const previousUrl = profile.avatarUrl;

    try {
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(path, file, {
          upsert: false,
          contentType: file.type,
          cacheControl: '3600',
        });
      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from('avatars').getPublicUrl(path);
      const updated = await updateMe(accessToken, { avatarUrl: data.publicUrl });
      setProfile(updated);

      const previousPath = avatarObjectPath(previousUrl, profile.id);
      if (previousPath && previousPath !== path) {
        void supabase.storage.from('avatars').remove([previousPath]);
      }

      setMessage(copy.saved);
      toast.success(es.toast.savedTitle, es.toast.savedMessage);
      router.refresh();
    } catch (err) {
      const message = err instanceof Error ? err.message : copy.error;
      setError(message);
      toast.error(es.toast.errorTitle, message);
    } finally {
      setPending(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  function passwordErrorMessage(
    reason: 'tooShort' | 'needLetter' | 'needDigit' | 'mismatch',
  ): string {
    switch (reason) {
      case 'mismatch':
        return copy.passwordMismatch;
      case 'tooShort':
        return copy.passwordTooShort;
      case 'needLetter':
        return copy.passwordNeedLetter;
      case 'needDigit':
        return copy.passwordNeedDigit;
    }
  }

  async function savePassword(event: React.FormEvent) {
    event.preventDefault();
    const check = validatePasswordChange(newPassword, confirmPassword);
    if (!check.ok) {
      const message = passwordErrorMessage(check.reason);
      setError(message);
      toast.error(es.toast.errorTitle, message);
      return;
    }
    setPending(true);
    setError(null);
    setMessage(null);
    const supabase = createClient();
    try {
      const { error: pwdError } = await supabase.auth.updateUser({
        password: newPassword,
      });
      if (pwdError) throw pwdError;
      setNewPassword('');
      setConfirmPassword('');
      setMessage(copy.passwordSaved);
      toast.success(es.toast.savedTitle, copy.passwordSaved);
    } catch (err) {
      const message = err instanceof Error ? err.message : copy.error;
      setError(message);
      toast.error(es.toast.errorTitle, message);
    } finally {
      setPending(false);
    }
  }

  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    toast.info(es.toast.logoutTitle, es.toast.logoutMessage);
    router.replace('/');
    router.refresh();
  }

  const roleLabel = profile.role === 'admin' ? copy.roleAdmin : copy.roleUser;

  return (
    <div className="mx-auto w-full max-w-xl">
      <PixelStack gap={5} align="stretch">
        <header className="flex items-center gap-2">
          <PxlIcon icon={Helmet} size={18} className="shrink-0 text-retro-gold" />
          <h1 className="font-pixel text-lg text-retro-text sm:text-xl">{copy.title}</h1>
        </header>

        {/* Identidad */}
        <section className={panelClass} aria-labelledby="profile-identity">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="relative mx-auto size-28 shrink-0 overflow-hidden rounded-md border-2 border-retro-border bg-retro-bg shadow-[0_0_0_1px_color-mix(in_srgb,var(--color-retro-gold)_40%,transparent)] sm:mx-0 sm:size-32">
              {profile.avatarUrl ? (
                <Image
                  key={profile.avatarUrl}
                  src={profile.avatarUrl}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="128px"
                  priority
                />
              ) : (
                <div className="flex size-full items-center justify-center bg-[radial-gradient(circle_at_top,var(--color-retro-surface),var(--color-retro-bg))]">
                  <PxlIcon icon={Helmet} size={40} className="text-retro-muted opacity-60" />
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1 text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <h2
                  id="profile-identity"
                  className="font-pixel text-base text-retro-text sm:text-lg"
                >
                  {profile.name}
                </h2>
                <PixelBadge tone="gold" size="sm" title={copy.role}>
                  {roleLabel}
                </PixelBadge>
              </div>
              <p className="mt-1 font-mono text-sm text-retro-green">@{profile.username}</p>
              {profile.email ? (
                <p className="mt-1 truncate font-mono text-xs text-retro-muted">
                  {profile.email}
                </p>
              ) : null}

              <div className="mt-4 flex flex-col items-center gap-2 sm:items-start">
                <input
                  ref={fileRef}
                  id={fileInputId}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  className="sr-only"
                  onChange={(e) => void onAvatarChange(e.target.files?.[0] ?? null)}
                  disabled={pending}
                />
                <PixelButton
                  type="button"
                  tone="neutral"
                  variant="outline"
                  size="sm"
                  disabled={pending}
                  onClick={() => fileRef.current?.click()}
                >
                  <span className="inline-flex items-center gap-2">
                    <PxlIcon icon={Upload} size={14} className="shrink-0" />
                    {copy.avatarChange}
                  </span>
                </PixelButton>
                <p className="font-mono text-[11px] text-retro-muted">{copy.avatarHint}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Biografía */}
        <section className={panelClass} aria-labelledby="profile-bio">
          <form onSubmit={saveProfile}>
            <PixelStack gap={3} align="stretch">
              <div className="flex items-center gap-2">
                <PxlIcon icon={Scroll} size={16} className="shrink-0 text-retro-cyan" />
                <h2 id="profile-bio" className="font-pixel text-sm text-retro-text">
                  {copy.description}
                </h2>
              </div>
              <p className="font-mono text-xs text-retro-muted">{copy.descriptionHint}</p>
              <PixelTextarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={5}
                aria-label={copy.description}
              />
              <div className="flex justify-end">
                <PixelButton type="submit" tone="green" disabled={pending}>
                  {copy.save}
                </PixelButton>
              </div>
            </PixelStack>
          </form>
        </section>

        {/* Contraseña */}
        <section className={panelClass} aria-labelledby="profile-password">
          <form onSubmit={savePassword}>
            <PixelStack gap={3} align="stretch">
              <div className="flex items-center gap-2">
                <PxlIcon icon={Lock} size={16} className="shrink-0 text-retro-muted" />
                <h2 id="profile-password" className="font-pixel text-sm text-retro-text">
                  {copy.passwordSection}
                </h2>
              </div>
              <label className="flex flex-col gap-1">
                <span className="font-mono text-xs text-retro-muted">{copy.newPassword}</span>
                <PixelPasswordInput
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={PASSWORD_MIN_LENGTH}
                  pattern="(?=.*[A-Za-zÁÉÍÓÚÜÑáéíóúüñ])(?=.*\d).{6,}"
                  title={copy.passwordHint}
                  hint={copy.passwordHint}
                  autoComplete="new-password"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-mono text-xs text-retro-muted">
                  {copy.confirmPassword}
                </span>
                <PixelPasswordInput
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={PASSWORD_MIN_LENGTH}
                  autoComplete="new-password"
                />
              </label>
              <div className="flex justify-end">
                <PixelButton
                  type="submit"
                  tone="neutral"
                  variant="outline"
                  disabled={pending}
                >
                  {copy.passwordSave}
                </PixelButton>
              </div>
            </PixelStack>
          </form>
        </section>

        {message ? (
          <p
            className="rounded-md border border-retro-green/40 bg-retro-green/10 px-3 py-2 font-mono text-sm text-retro-green"
            role="status"
          >
            {message}
          </p>
        ) : null}
        {error ? (
          <p
            className="rounded-md border border-retro-red/40 bg-retro-red/10 px-3 py-2 font-mono text-sm text-retro-red"
            role="alert"
          >
            {error}
          </p>
        ) : null}

        <div className="flex justify-center border-t border-retro-border/50 pt-4">
          <PixelButton
            type="button"
            tone="red"
            variant="outline"
            size="sm"
            onClick={() => void logout()}
          >
            <span className="inline-flex items-center gap-2">
              <PxlIcon icon={Close} size={14} className="shrink-0" />
              {copy.logout}
            </span>
          </PixelButton>
        </div>
      </PixelStack>
    </div>
  );
}
