import { Suspense } from 'react';
import { connection } from 'next/server';
import { redirect } from 'next/navigation';
import { ProfileForm } from '@/components/auth/profile-form';
import { PageLoader } from '@/components/shared/page-loader';
import { getMe } from '@/lib/auth-api';
import { getMessages } from '@/lib/messages';
import { createClient } from '@/lib/supabase/server';

export default function ProfilePage() {
  return (
    <Suspense fallback={<PageLoader />}>
      <ProfileContent />
    </Suspense>
  );
}

async function ProfileContent() {
  // Auth + cookies: espera el request real (cacheComponents).
  await connection();

  const { pages } = getMessages('es');
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login?next=/perfil');
  }

  const {
    data: { session },
  } = await supabase.auth.getSession();
  const token = session?.access_token;
  if (!token) {
    redirect('/login?next=/perfil');
  }

  const me = await getMe(token);

  return (
    <div className="flex flex-1 justify-center px-4 py-8 md:px-6 md:py-12">
      <ProfileForm copy={pages.profile} initial={me} accessToken={token} />
    </div>
  );
}
