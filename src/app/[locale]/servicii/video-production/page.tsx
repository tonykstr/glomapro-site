'use client';

import { useTranslations } from 'next-intl';
import { ServicePageTemplate } from '@/components/services/ServicePageTemplate';

export default function VideoProductionPage() {
  const t = useTranslations('Services.VideoProduction');

  return (
    <ServicePageTemplate
      title={t('title')}
      subtitle={t('subtitle')}
      heroText={t('heroText')}
      painTitle={t('painTitle')}
      pains={[t('pain1'), t('pain2'), t('pain3'), t('pain4')]}
      processTitle={t('processTitle')}
      steps={[
        { title: t('step1Title'), description: t('step1Desc') },
        { title: t('step2Title'), description: t('step2Desc') },
        { title: t('step3Title'), description: t('step3Desc') },
        { title: t('step4Title'), description: t('step4Desc') },
      ]}
      deliverablesTitle={t('deliverablesTitle')}
      deliverables={[
        t('deliverable1'),
        t('deliverable2'),
        t('deliverable3'),
        t('deliverable4'),
        t('deliverable5'),
      ]}
    />
  );
}
