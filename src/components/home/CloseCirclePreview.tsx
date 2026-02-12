'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Section } from '@/components/ui/Section';
import { BentoTile } from '@/components/ui/BentoTile';
import { Placeholder } from '@/components/ui/Placeholder';
import { fadeInUp, staggerContainer } from '@/lib/motion';
import { useMotionSafe } from '@/hooks/useReducedMotion';
import { User, Clock, Zap } from 'lucide-react';

export function CloseCirclePreview() {
  const t = useTranslations('Home.CloseCircle');
  const { getVariants, getContainerVariants } = useMotionSafe();

  const members = [
    {
      name: t('member1Name'),
      role: t('member1Role'),
      response: t('member1Response'),
    },
    {
      name: t('member2Name'),
      role: t('member2Role'),
      response: t('member2Response'),
    },
    {
      name: t('member3Name'),
      role: t('member3Role'),
      response: t('member3Response'),
    },
    {
      name: t('member4Name'),
      role: t('member4Role'),
      response: t('member4Response'),
    },
  ];

  const rhythm = [
    { label: t('rhythmDay1'), position: 0 },
    { label: t('rhythmDay2'), position: 50 },
    { label: t('rhythmDay3'), position: 100 },
  ];

  return (
    <Section withGlow>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={getContainerVariants(staggerContainer)}
        className="space-y-12"
      >
        {/* Header */}
        <motion.div variants={getVariants(fadeInUp)}>
          <span className="text-label text-cyan-fresh/60 block mb-3">{t('sectionLabel')}</span>
          <h2 className="text-h2 text-white/90 mb-3">{t('title')}</h2>
          <p className="text-body-lg text-white/50 max-w-[600px]">{t('subtitle')}</p>
        </motion.div>

        {/* Team cards */}
        <motion.div
          variants={getVariants(fadeInUp)}
          className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4"
        >
          {members.map((member, i) => (
            <div key={i} className="col-span-4 md:col-span-3 lg:col-span-3">
              <BentoTile className="h-full group">
                {/* Photo placeholder with hover clip */}
                <div className="relative mb-4 rounded-[var(--radius-bento-sm)] overflow-hidden">
                  <Placeholder
                    type="image"
                    label="(Aici foto echipă)"
                    aspectRatio="1/1"
                  />
                  {/* Hover overlay: micro-clip placeholder */}
                  <div className="absolute inset-0 bg-charcoal-deep/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Placeholder
                      type="clip"
                      label="(Aici micro-clip 2-4s)"
                      aspectRatio="1/1"
                      className="w-full h-full"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <User size={14} className="text-white/30" />
                    <h4 className="text-body font-semibold text-white/90">{member.name}</h4>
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

        {/* Operating rhythm */}
        <motion.div variants={getVariants(fadeInUp)}>
          <BentoTile variant="dark">
            <div className="flex items-center gap-2 mb-6">
              <Zap size={16} className="text-cyan-fresh/60" />
              <h3 className="text-h3 text-white/80">{t('rhythmTitle')}</h3>
            </div>

            {/* Timeline */}
            <div className="relative">
              {/* Line */}
              <div className="absolute top-3 left-0 right-0 h-px bg-white/[0.08]" />
              <motion.div
                className="absolute top-3 left-0 h-px bg-gradient-to-r from-royal-blue to-cyan-fresh"
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: 'easeInOut' }}
              />

              {/* Nodes */}
              <div className="relative flex justify-between">
                {rhythm.map((step, i) => (
                  <div key={i} className="flex flex-col items-center" style={{ width: '30%' }}>
                    <div className="w-6 h-6 rounded-full bg-surface border-2 border-cyan-fresh/30 flex items-center justify-center mb-3">
                      <div className="w-2 h-2 rounded-full bg-cyan-fresh/60" />
                    </div>
                    <span className="text-caption text-white/50 text-center">{step.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </BentoTile>
        </motion.div>
      </motion.div>
    </Section>
  );
}
