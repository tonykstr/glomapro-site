'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/Button';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { fadeInUp, staggerContainer } from '@/lib/motion';
import { useMotionSafe } from '@/hooks/useReducedMotion';
import { ROUTES } from '@/lib/constants';

export function Hero() {
  const t = useTranslations('Home.Hero');
  const containerRef = useRef<HTMLDivElement>(null);
  const { prefersReduced, getVariants, getContainerVariants } = useMotionSafe();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Parallax for background elements
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[90vh] flex items-center overflow-hidden"
    >
      {/* Background: animated gradient placeholder for video-scrub */}
      <motion.div
        className="absolute inset-0"
        style={{ y: prefersReduced ? 0 : bgY, opacity }}
      >
        {/* Phase gradient simulating video scrub */}
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal-deep via-charcoal to-surface" />

        {/* Animated gradient overlay */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              'radial-gradient(ellipse at 30% 40%, rgba(0,80,255,0.15) 0%, transparent 50%), radial-gradient(ellipse at 70% 60%, rgba(11,246,220,0.1) 0%, transparent 50%)',
          }}
        />

        {/* Noise */}
        <div
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: 'url(/textures/noise.svg)', backgroundRepeat: 'repeat' }}
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-8 py-20 lg:py-32 w-full">
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left: Copy + CTAs */}
          <motion.div
            className="col-span-4 md:col-span-6 lg:col-span-7"
            initial="hidden"
            animate="visible"
            variants={getContainerVariants(staggerContainer)}
          >
            <motion.h1
              variants={getVariants(fadeInUp)}
              className="text-h1 lg:text-display text-white font-heading tracking-tight mb-4 lg:mb-6"
            >
              {t('h1')}
            </motion.h1>

            <motion.p
              variants={getVariants(fadeInUp)}
              className="text-body-lg text-white/60 max-w-[540px] mb-8 lg:mb-10"
            >
              {t('h2')}
            </motion.p>

            <motion.div
              variants={getVariants(fadeInUp)}
              className="flex flex-wrap gap-3"
            >
              <Link href={ROUTES.apply}>
                <Button variant="cta" size="lg">
                  {t('ctaPrimary')}
                </Button>
              </Link>
              <Link href={ROUTES.vault}>
                <Button variant="secondary" size="lg">
                  {t('ctaSecondary')}
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right: Proof tile stack */}
          <motion.div
            className="col-span-4 md:col-span-6 lg:col-span-5 flex flex-col gap-3 lg:gap-4 mt-8 lg:mt-0"
            initial="hidden"
            animate="visible"
            variants={getContainerVariants(staggerContainer)}
          >
            {/* Proof tile 1 */}
            <motion.div
              variants={getVariants(fadeInUp)}
              className="glass-light rounded-[var(--radius-bento)] p-5 lg:p-6"
            >
              <span className="text-label text-white/30">{t('proofTile1Label')}</span>
              <div className="text-h2 font-heading text-gradient-brand mt-1">
                <AnimatedCounter value={t('proofTile1Value')} />
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-3 lg:gap-4">
              {/* Proof tile 2 */}
              <motion.div
                variants={getVariants(fadeInUp)}
                className="glass-light rounded-[var(--radius-bento)] p-5"
              >
                <span className="text-label text-white/30">{t('proofTile2Label')}</span>
                <div className="text-h3 font-heading text-white mt-1">
                  <AnimatedCounter value={t('proofTile2Value')} />
                </div>
              </motion.div>

              {/* Proof tile 3 */}
              <motion.div
                variants={getVariants(fadeInUp)}
                className="glass-light rounded-[var(--radius-bento)] p-5"
              >
                <span className="text-label text-white/30">{t('proofTile3Label')}</span>
                <div className="text-h3 font-heading text-cyan-fresh mt-1">
                  <AnimatedCounter value={t('proofTile3Value')} />
                </div>
              </motion.div>
            </div>

            {/* Placeholder for founder clip / live dashboard */}
            <motion.div
              variants={getVariants(fadeInUp)}
              className="glass-light rounded-[var(--radius-bento)] p-4 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-royal-blue to-cyan-fresh flex items-center justify-center flex-shrink-0">
                <div className="w-3 h-3 rounded-full bg-white/80" />
              </div>
              <div>
                <div className="text-xs font-semibold text-white/60">(Aici video fondator — 6s clip)</div>
                <div className="text-[10px] text-white/30 mt-0.5">Thumbnail cu auto-play la hover</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-charcoal to-transparent pointer-events-none" />
    </section>
  );
}
