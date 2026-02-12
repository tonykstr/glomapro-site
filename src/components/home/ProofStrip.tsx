'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Section } from '@/components/ui/Section';
import { Chip } from '@/components/ui/Chip';
import { Placeholder } from '@/components/ui/Placeholder';
import { staggerContainer, fadeInUp } from '@/lib/motion';
import { useMotionSafe } from '@/hooks/useReducedMotion';
import { Search, FileText, Monitor, BookOpen } from 'lucide-react';

export function ProofStrip() {
  const t = useTranslations('Home.ProofStrip');
  const [activeChip, setActiveChip] = useState<number | null>(null);
  const { getVariants, getContainerVariants } = useMotionSafe();

  const chips = [
    {
      label: t('chip1'),
      detail: t('chip1Detail'),
      icon: Search,
      expandedContent: (
        <div className="space-y-3">
          <p className="text-white/60">{t('chip1Detail')}</p>
          <Placeholder type="clip" label="(Aici Loom-style audit clip)" aspectRatio="16/9" />
        </div>
      ),
    },
    {
      label: t('chip2'),
      detail: t('chip2Detail'),
      icon: FileText,
      expandedContent: (
        <div className="space-y-3">
          <p className="text-white/60">{t('chip2Detail')}</p>
          <div className="p-4 rounded-[var(--radius-bento-sm)] bg-charcoal-deep border border-white/[0.04] font-mono text-xs text-white/40 leading-relaxed">
            <p>§1. Durata: lunar, fără lock-in.</p>
            <p>§2. Rezilierea: cu 15 zile preaviz.</p>
            <p>§3. Proprietate: toate asset-urile rămân ale clientului.</p>
            <p className="mt-2 text-white/25">(Fragment contract — termeni reali)</p>
          </div>
        </div>
      ),
    },
    {
      label: t('chip3'),
      detail: t('chip3Detail'),
      icon: Monitor,
      expandedContent: (
        <div className="space-y-3">
          <p className="text-white/60">{t('chip3Detail')}</p>
          <Placeholder type="chart" label="(Aici screenshot analytics — blur)" aspectRatio="16/9" />
        </div>
      ),
    },
    {
      label: t('chip4'),
      detail: t('chip4Detail'),
      icon: BookOpen,
      expandedContent: (
        <div className="space-y-3">
          <p className="text-white/60">{t('chip4Detail')}</p>
          <Placeholder type="image" label="(Aici screenshot proces documentat)" aspectRatio="16/9" />
        </div>
      ),
    },
  ];

  return (
    <Section withGlow>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={getContainerVariants(staggerContainer)}
        className="space-y-8"
      >
        <motion.div variants={getVariants(fadeInUp)}>
          <span className="text-label text-cyan-fresh/60 block mb-3">PROOF</span>
          <h2 className="text-h2 text-white/90">{t('title')}</h2>
        </motion.div>

        <motion.div
          variants={getVariants(fadeInUp)}
          className="flex flex-wrap gap-3"
        >
          {chips.map((chip, i) => (
            <Chip
              key={i}
              variant="proof"
              active={activeChip === i}
              onClick={() => setActiveChip(activeChip === i ? null : i)}
              expandedContent={chip.expandedContent}
            >
              <chip.icon size={14} className="opacity-60" />
              {chip.label}
            </Chip>
          ))}
        </motion.div>
      </motion.div>
    </Section>
  );
}
