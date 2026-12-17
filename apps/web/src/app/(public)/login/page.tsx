import { Suspense } from 'react';
import { LoginForm } from '@/components/auth/login-form';
import { PageLoader } from '@/components/shared/page-loader';
import { getMessages } from '@/lib/messages';

export default function LoginPage() {
  const { pages } = getMessages('es');

  return (
    <div className="flex flex-1 items-center px-4 py-10 md:px-6">
      <Suspense fallback={<PageLoader />}>
        <LoginForm copy={pages.login} />
      </Suspense>
    </div>
  );
}
