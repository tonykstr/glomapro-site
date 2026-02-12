'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Section } from '@/components/ui/Section';
import { BentoTile } from '@/components/ui/BentoTile';
import { Placeholder } from '@/components/ui/Placeholder';
import { Button } from '@/components/ui/Button';
import { fadeInUp, staggerContainer } from '@/lib/motion';
import { useMotionSafe } from '@/hooks/useReducedMotion';
import { ROUTES } from '@/lib/constants';
import { User, Clock, Shield, Eye, Target, Zap } from 'lucide-react';

export default function AboutPage() {
  const t = useTranslations('About');
  const { getVariants, getContainerVariants } = useMotionSafe();

  const members = [
    { name: 'Fondator / Strateg', role: 'Deține strategia de achiziție end-to-end', response: '< 4h timp de răspuns' },
    { name: 'Media Buyer Senior', role: 'Operează Meta & Google la scală', response: 'Optimizări zilnice' },
    { name: 'Creative Director', role: 'Produce și testează creative iterativ', response: 'Batch-uri noi la fiecare 2 săptămâni' },
    { name: 'Funnel Engineer', role: 'Construiește mecanisme de conversie', response: 'Tracking validat înainte de lansare' },
  ];

  const values = [
    { icon: Shield, title: t('value1Title'), text: t('value1Text') },
    { icon: Eye, title: t('value2Title'), text: t('value2Text') },
    { icon: Target, title: t('value3Title'), text: t('value3Text') },
    { icon: Zap, title: t('value4Title'), text: t('value4Text') },
  ];

  const rhythm = [
    { label: 'Luni — Analiză & priorități', position: 0 },
    { label: 'Marți–Joi — Execuție & teste', position: 50 },
    { label: 'Vineri — Raport & decizie', position: 100 },
  ];

  return (
    <>
      {/* Hero */}
      <Section withGlow>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={getContainerVariants(staggerContainer)}
          className="space-y-6"
        >
          <motion.div variants={getVariants(fadeInUp)}>
            <h1 className="text-h1 text-white/90 mb-3">{t('pageTitle')}</h1>
            <p className="text-body-lg text-white/50 max-w-[600px]">{t('pageSubtitle')}</p>
          </motion.div>
        </motion.div>
      </Section>

      {/* Philosophy */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={getContainerVariants(staggerContainer)}
          className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-8 items-center"
        >
          <motion.div variants={getVariants(fadeInUp)} className="col-span-4 md:col-span-6 lg:col-span-6">
            <h2 className="text-h2 text-white/90 mb-4">{t('philosophyTitle')}</h2>
            <p className="text-body-lg text-white/50">{t('philosophyText')}</p>
          </motion.div>
          <motion.div variants={getVariants(fadeInUp)} className="col-span-4 md:col-span-6 lg:col-span-5 lg:col-start-8">
            <Placeholder type="image" label="(Aici imagine echipă / birou)" aspectRatio="4/3" />
          </motion.div>
        </motion.div>
      </Section>

      {/* Team */}
      <Section withGlow>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={getContainerVariants(staggerContainer)}
          className="space-y-10"
        >
          <motion.div variants={getVariants(fadeInUp)}>
            <h2 className="text-h2 text-white/90">{t('teamTitle')}</h2>
          </motion.div>
          <motion.div
            variants={getVariants(fadeInUp)}
            className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4"
          >
            {members.map((member, i) => (
              <div key={i} className="col-span-4 md:col-span-3 lg:col-span-3">
                <BentoTile className="h-full group">
                  <div className="relative mb-4 rounded-[var(--radius-bento-sm)] overflow-hidden">
                    <Placeholder type="image" label="(Aici foto)" aspectRatio="1/1" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <User size={14} className="text-white/30" />
                      <h3 className="text-body font-semibold text-white/90">{member.name}</h3>
                    </div>
                    <p className="text-caption text-white/40">{member.role}</p>
                    <div className="flex items-center gap-1.5 pt-1">
                      <Clock size={12} className="text-cyan-fresh/50" />
                      <span className="text-caption text-cyan-fresh/60">{member.response}</span>
                    </div>
                  </div>
                </BentoTile>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </Section>

      {/* Operating Rhythm */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={getContainerVariants(staggerContainer)}
          className="space-y-8"
        >
          <motion.div variants={getVariants(fadeInUp)}>
            <h2 className="text-h2 text-white/90">{t('rhythmTitle')}</h2>
          </motion.div>
          <motion.div variants={getVariants(fadeInUp)}>
            <BentoTile variant="dark">
              <div className="relative py-4">
                <div className="absolute top-1/2 left-0 right-0 h-px bg-white/[0.08]" />
                <motion.div
                  className="absolute top-1/2 left-0 h-px bg-gradient-to-r from-royal-blue to-cyan-fresh"
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: 'easeInOut' }}
                />
                <div className="relative flex justify-between">
                  {rhythm.map((step, i) => (
                    <div key={i} className="flex flex-col items-center text-center" style={{ width: '30%' }}>
                      <div className="w-8 h-8 rounded-full bg-surface border-2 border-cyan-fresh/30 flex items-center justify-center mb-3">
                        <div className="w-3 h-3 rounded-full bg-cyan-fresh/60" />
                      </div>
                      <span className="text-caption text-white/50">{step.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </BentoTile>
          </motion.div>
        </motion.div>
      </Section>

      {/* Values */}
      <Section withGlow>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={getContainerVariants(staggerContainer)}
          className="space-y-10"
        >
          <motion.div variants={getVariants(fadeInUp)}>
            <h2 className="text-h2 text-white/90">{t('valuesTitle')}</h2>
          </motion.div>
          <motion.div
            variants={getVariants(fadeInUp)}
            className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4"
          >
            {values.map((val, i) => (
              <div key={i} className="col-span-4 md:col-span-3 lg:col-span-3">
                <BentoTile variant="accent" className="h-full">
                  <val.icon size={24} className="text-cyan-fresh/60 mb-3" />
                  <h3 className="text-body font-semibold text-white/90 mb-2">{val.title}</h3>
                  <p className="text-caption text-white/40">{val.text}</p>
                </BentoTile>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="text-center">
          <Link href={ROUTES.apply}>
            <Button variant="cta" size="lg">Aplică în Close Circle</Button>
          </Link>
        </div>
      </Section>
    </>
  );
}
