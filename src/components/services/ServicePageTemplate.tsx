'use client';

import { motion } from 'framer-motion';
import { Link } from '@/i18n/navigation';
import { Section } from '@/components/ui/Section';
import { BentoTile } from '@/components/ui/BentoTile';
import { Button } from '@/components/ui/Button';
import { Placeholder } from '@/components/ui/Placeholder';
import { ProcessTimeline } from './ProcessTimeline';
import { fadeInUp, staggerContainer } from '@/lib/motion';
import { useMotionSafe } from '@/hooks/useReducedMotion';
import { ROUTES } from '@/lib/constants';
import { AlertTriangle, CheckCircle } from 'lucide-react';

interface ServicePageTemplateProps {
  title: string;
  subtitle: string;
  heroText: string;
  painTitle: string;
  pains: string[];
  processTitle: string;
  steps: { title: string; description: string }[];
  deliverablesTitle: string;
  deliverables: string[];
  ctaText?: string;
}

export function ServicePageTemplate({
  title,
  subtitle,
  heroText,
  painTitle,
  pains,
  processTitle,
  steps,
  deliverablesTitle,
  deliverables,
  ctaText = 'Aplică în Close Circle',
}: ServicePageTemplateProps) {
  const { getVariants, getContainerVariants } = useMotionSafe();

  return (
    <>
      {/* Hero */}
      <Section withGlow>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={getContainerVariants(staggerContainer)}
          className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-8 items-center"
        >
          <motion.div variants={getVariants(fadeInUp)} className="col-span-4 md:col-span-6 lg:col-span-6">
            <span className="text-label text-cyan-fresh/60 block mb-3">SERVICIU</span>
            <h1 className="text-h1 text-white/90 mb-3">{title}</h1>
            <p className="text-h3 text-white/50 mb-6">{subtitle}</p>
            <p className="text-body-lg text-white/40">{heroText}</p>
          </motion.div>
          <motion.div variants={getVariants(fadeInUp)} className="col-span-4 md:col-span-6 lg:col-span-5 lg:col-start-8">
            <Placeholder type="image" label="(Aici imagine serviciu hero)" aspectRatio="4/3" />
          </motion.div>
        </motion.div>
      </Section>

      {/* Pain points */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={getContainerVariants(staggerContainer)}
          className="space-y-8"
        >
          <motion.div variants={getVariants(fadeInUp)}>
            <h2 className="text-h2 text-white/90">{painTitle}</h2>
          </motion.div>
          <motion.div
            variants={getVariants(fadeInUp)}
            className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4"
          >
            {pains.map((pain, i) => (
              <div key={i} className="col-span-4 md:col-span-3 lg:col-span-3">
                <BentoTile variant="dark" className="h-full">
                  <AlertTriangle size={18} className="text-peach-warmth/50 mb-3" />
                  <p className="text-body text-white/60">{pain}</p>
                </BentoTile>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </Section>

      {/* Process */}
      <Section withGlow>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={getContainerVariants(staggerContainer)}
          className="space-y-10"
        >
          <motion.div variants={getVariants(fadeInUp)}>
            <h2 className="text-h2 text-white/90">{processTitle}</h2>
          </motion.div>
          <motion.div variants={getVariants(fadeInUp)}>
            <ProcessTimeline steps={steps} />
          </motion.div>
        </motion.div>
      </Section>

      {/* Deliverables */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={getContainerVariants(staggerContainer)}
          className="space-y-8"
        >
          <motion.div variants={getVariants(fadeInUp)}>
            <h2 className="text-h2 text-white/90">{deliverablesTitle}</h2>
          </motion.div>
          <motion.div
            variants={getVariants(fadeInUp)}
            className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4"
          >
            {deliverables.map((d, i) => (
              <div key={i} className="col-span-4 md:col-span-3 lg:col-span-4">
                <BentoTile className="h-full">
                  <div className="flex items-start gap-3">
                    <CheckCircle size={18} className="text-cyan-fresh/60 flex-shrink-0 mt-0.5" />
                    <p className="text-body text-white/70">{d}</p>
                  </div>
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
            <Button variant="cta" size="lg">{ctaText}</Button>
          </Link>
        </div>
      </Section>
    </>
  );
}
