'use client';

import { motion } from 'framer-motion';
import { BentoTile } from '@/components/ui/BentoTile';
import { useMotionSafe } from '@/hooks/useReducedMotion';

interface ProcessTimelineProps {
  steps: { title: string; description: string }[];
}

export function ProcessTimeline({ steps }: ProcessTimelineProps) {
  const { prefersReduced } = useMotionSafe();

  return (
    <div className="relative">
      {/* Vertical line (desktop) */}
      <div className="hidden lg:block absolute left-8 top-0 bottom-0 w-px bg-white/[0.06]" />
      <motion.div
        className="hidden lg:block absolute left-8 top-0 w-px bg-gradient-to-b from-royal-blue to-cyan-fresh"
        initial={{ height: 0 }}
        whileInView={{ height: '100%' }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: 'easeInOut' }}
      />

      <div className="space-y-4 lg:space-y-6">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={prefersReduced ? { duration: 0.01 } : { delay: i * 0.15, duration: 0.5 }}
            className="relative lg:pl-20"
          >
            {/* Step number */}
            <div className="hidden lg:flex absolute left-0 top-6 w-16 h-16 items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-surface border-2 border-cyan-fresh/20 flex items-center justify-center">
                <span className="text-sm font-bold text-cyan-fresh/60">{i + 1}</span>
              </div>
            </div>

            <BentoTile>
              <div className="flex items-start gap-3 lg:gap-0">
                {/* Mobile step number */}
                <div className="lg:hidden w-8 h-8 rounded-full bg-surface border-2 border-cyan-fresh/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-cyan-fresh/60">{i + 1}</span>
                </div>
                <div>
                  <h3 className="text-h3 text-white/80 mb-2">{step.title}</h3>
                  <p className="text-body text-white/50">{step.description}</p>
                </div>
              </div>
            </BentoTile>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
