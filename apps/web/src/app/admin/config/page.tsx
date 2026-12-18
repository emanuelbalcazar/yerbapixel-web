import Link from 'next/link';
import { Suspense } from 'react';
import { connection } from 'next/server';
import { PixelButton } from '@pxlkit/ui-kit';
import { AdminSection } from '@/components/admin/admin-section';
import { HomeSettingsForm } from '@/components/admin/home-settings-form';
import { PageLoader } from '@/components/shared/page-loader';
import { getAdminSetting } from '@/lib/admin-content-api';
import { requireAdminAccessToken } from '@/lib/admin-session';
import type { HomeSettingValue } from '@/lib/api-types';
import { getMessages } from '@/lib/messages';

type HomeLocale = 'es' | 'en';

type Props = {
  searchParams: Promise<{ locale?: string }>;
};

export default function AdminConfigPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<PageLoader />}>
      <AdminConfigContent searchParams={searchParams} />
    </Suspense>
  );
}

async function AdminConfigContent({ searchParams }: Props) {
  await connection();

  const params = await searchParams;
  const locale: HomeLocale = params.locale === 'en' ? 'en' : 'es';
  const settingKey = `home.${locale}`;

  const { pages } = getMessages('es');
  const a = pages.admin;
  const token = await requireAdminAccessToken(
    `/admin/config?locale=${locale}`,
  );

  let initial: HomeSettingValue | null = null;
  let exists = false;
  try {
    const setting = await getAdminSetting(token, settingKey);
    initial = setting.value as HomeSettingValue;
    exists = true;
  } catch {
    // Todavía no hay esa key: el form guarda con upsert.
  }

  return (
    <AdminSection
      title={a.configTitle}
      description={a.configSubtitle}
      actions={
        <div className="flex flex-wrap gap-2">
          <PixelButton
            tone={locale === 'es' ? 'green' : 'neutral'}
            variant={locale === 'es' ? 'solid' : 'outline'}
            size="sm"
            asChild
          >
            <Link href="/admin/config?locale=es">{a.configLocaleEs}</Link>
          </PixelButton>
          <PixelButton
            tone={locale === 'en' ? 'green' : 'neutral'}
            variant={locale === 'en' ? 'solid' : 'outline'}
            size="sm"
            asChild
          >
            <Link href="/admin/config?locale=en">{a.configLocaleEn}</Link>
          </PixelButton>
        </div>
      }
    >
      <HomeSettingsForm
        key={settingKey}
        copy={a}
        accessToken={token}
        settingKey={settingKey}
        initial={initial}
        exists={exists}
      />
    </AdminSection>
  );
}
