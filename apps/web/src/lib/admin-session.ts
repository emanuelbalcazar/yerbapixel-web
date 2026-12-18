import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export type AdminSession = {
  accessToken: string;
  userId: string;
};

/** Sesión admin para páginas del panel; redirige a login si falta. */
export async function requireAdminSession(
  nextPath: string,
): Promise<AdminSession> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  }

  const {
    data: { session },
  } = await supabase.auth.getSession();
  const accessToken = session?.access_token;
  if (!accessToken) {
    redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  }

  return { accessToken, userId: user.id };
}

/** Token admin para páginas del panel; redirige a login si falta. */
export async function requireAdminAccessToken(
  nextPath: string,
): Promise<string> {
  const { accessToken } = await requireAdminSession(nextPath);
  return accessToken;
}
