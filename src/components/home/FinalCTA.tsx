'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/Button';
import { fadeInUp, staggerContainer } from '@/lib/motion';
import { useMotionSafe } from '@/hooks/useReducedMotion';
import { ROUTES } from '@/lib/constants';

export function FinalCTA() {
  const t = useTranslations('Home.FinalCTA');
  const { getVariants, getContainerVariants } = useMotionSafe();

  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-royal-blue/10 via-charcoal to-charcoal-deep" />

      {/* Floating blob decorations */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-royal-blue/[0.06] blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-cyan-fresh/[0.04] blur-[80px] pointer-events-none" />

      {/* Noise */}
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: 'url(/textures/noise.svg)', backgroundRepeat: 'repeat' }}
      />

      {/* Content */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={getContainerVariants(staggerContainer)}
        className="relative z-10 max-w-[800px] mx-auto px-6 lg:px-8 text-center"
      >
        <motion.h2
          variants={getVariants(fadeInUp)}
          className="text-h1 lg:text-display text-white font-heading tracking-tight mb-6"
        >
          {t('title')}
        </motion.h2>

        <motion.p
          variants={getVariants(fadeInUp)}
          className="text-body-lg text-white/50 mb-10"
        >
          {t('subtitle')}
        </motion.p>

        <motion.div variants={getVariants(fadeInUp)}>
          <Link href={ROUTES.apply}>
            <Button variant="cta" size="lg">
              {t('cta')}
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
