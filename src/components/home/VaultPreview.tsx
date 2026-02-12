'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { fadeInUp, staggerContainer } from '@/lib/motion';
import { useMotionSafe } from '@/hooks/useReducedMotion';
import { ROUTES } from '@/lib/constants';
import { ArrowRight } from 'lucide-react';

export function VaultPreview() {
  const t = useTranslations('Home.VaultPreview');
  const { getVariants, getContainerVariants } = useMotionSafe();

  const cases = [
    {
      title: t('case1Title'),
      metric: t('case1Metric'),
      tag: t('case1Tag'),
    },
    {
      title: t('case2Title'),
      metric: t('case2Metric'),
      tag: t('case2Tag'),
    },
    {
      title: t('case3Title'),
      metric: t('case3Metric'),
      tag: t('case3Tag'),
    },
  ];

  return (
    <Section>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={getContainerVariants(staggerContainer)}
        className="space-y-10"
      >
        {/* Header */}
        <motion.div variants={getVariants(fadeInUp)} className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div>
            <span className="text-label text-cyan-fresh/60 block mb-3">{t('sectionLabel')}</span>
            <h2 className="text-h2 text-white/90 mb-2">{t('title')}</h2>
            <p className="text-body text-white/50 max-w-[500px]">{t('subtitle')}</p>
          </div>
          <Link href={ROUTES.vault}>
            <Button variant="secondary" size="md">
              {t('viewAll')}
              <ArrowRight size={16} />
            </Button>
          </Link>
        </motion.div>

        {/* Case cards */}
        <motion.div
          variants={getVariants(fadeInUp)}
          className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4 lg:gap-6"
        >
          {cases.map((cs, i) => (
            <div key={i} className="col-span-4 md:col-span-3 lg:col-span-4">
              <Card
                title={cs.title}
                metric={cs.metric}
                tags={[cs.tag]}
                placeholderType="video"
                placeholderLabel={`(Aici video case study — 6-12s clip)`}
              />
            </div>
          ))}
        </motion.div>
      </motion.div>
    </Section>
  );
}
