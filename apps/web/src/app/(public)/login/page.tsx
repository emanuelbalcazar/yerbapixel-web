import { Suspense } from 'react';
import { AuthForms } from '@/components/auth/auth-forms';
import { PageLoader } from '@/components/shared/page-loader';
import { getMessages } from '@/lib/messages';

export default function LoginPage() {
  const { pages } = getMessages('es');

  return (
    <div className="flex flex-1 items-center px-4 py-10 md:px-6">
      <Suspense fallback={<PageLoader />}>
        <AuthForms login={pages.login} register={pages.register} />
      </Suspense>
    </div>
  );
}
