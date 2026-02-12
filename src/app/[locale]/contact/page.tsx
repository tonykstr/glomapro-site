'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Section } from '@/components/ui/Section';
import { BentoTile } from '@/components/ui/BentoTile';
import { Button } from '@/components/ui/Button';
import { Placeholder } from '@/components/ui/Placeholder';
import { fadeInUp, staggerContainer } from '@/lib/motion';
import { useMotionSafe } from '@/hooks/useReducedMotion';
import { ROUTES } from '@/lib/constants';
import { Mail, Phone, ArrowRight } from 'lucide-react';

export default function ContactPage() {
  const t = useTranslations('Contact');
  const { getVariants, getContainerVariants } = useMotionSafe();

  const inputClass =
    'w-full bg-charcoal-deep border border-white/[0.08] rounded-[var(--radius-bento-sm)] px-4 py-3 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-cyan-fresh/30 transition-colors';

  return (
    <Section withGlow>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={getContainerVariants(staggerContainer)}
        className="space-y-10"
      >
        <motion.div variants={getVariants(fadeInUp)}>
          <h1 className="text-h1 text-white/90 mb-3">{t('pageTitle')}</h1>
          <p className="text-body-lg text-white/50 max-w-[500px]">{t('pageSubtitle')}</p>
        </motion.div>

        <motion.div
          variants={getVariants(fadeInUp)}
          className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-6"
        >
          {/* Contact info */}
          <div className="col-span-4 md:col-span-3 lg:col-span-5 space-y-4">
            <BentoTile>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-royal-blue/10 flex items-center justify-center">
                  <Mail size={18} className="text-vivid-sky" />
                </div>
                <div>
                  <span className="text-label text-white/30 block">EMAIL</span>
                  <span className="text-body text-white/70">{t('email')}</span>
                </div>
              </div>
            </BentoTile>

            <BentoTile>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-royal-blue/10 flex items-center justify-center">
                  <Phone size={18} className="text-vivid-sky" />
                </div>
                <div>
                  <span className="text-label text-white/30 block">TELEFON</span>
                  <span className="text-body text-white/70">{t('phone')}</span>
                </div>
              </div>
            </BentoTile>

            {/* Map placeholder */}
            <Placeholder type="image" label="(Aici hartă / locație)" aspectRatio="16/9" />

            {/* Apply note */}
            <BentoTile variant="accent">
              <p className="text-body text-white/60 mb-3">{t('applyNote')}</p>
              <Link href={ROUTES.apply} className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-fresh hover:text-white transition-colors">
                {t('applyLink')} <ArrowRight size={14} />
              </Link>
            </BentoTile>
          </div>

          {/* Contact form */}
          <div className="col-span-4 md:col-span-3 lg:col-span-6 lg:col-start-7">
            <BentoTile>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-caption text-white/40 mb-2">{t('formName')}</label>
                  <input type="text" className={inputClass} />
                </div>
                <div>
                  <label className="block text-caption text-white/40 mb-2">{t('formEmail')}</label>
                  <input type="email" className={inputClass} />
                </div>
                <div>
                  <label className="block text-caption text-white/40 mb-2">{t('formMessage')}</label>
                  <textarea className={`${inputClass} min-h-[140px] resize-none`} />
                </div>
                <Button variant="primary" size="md" type="submit">
                  {t('formSubmit')}
                </Button>
              </form>
            </BentoTile>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}
