import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

/** Token admin para páginas del panel; redirige a login si falta. */
export async function requireAdminAccessToken(nextPath: string): Promise<string> {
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
  const token = session?.access_token;
  if (!token) {
    redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  }

  return token;
}
