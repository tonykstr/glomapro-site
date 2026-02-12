'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Section } from '@/components/ui/Section';
import { BentoTile } from '@/components/ui/BentoTile';
import { fadeInUp, staggerContainer, snapTransition } from '@/lib/motion';
import { useMotionSafe } from '@/hooks/useReducedMotion';
import { ChevronLeft, ChevronRight, Stamp } from 'lucide-react';

export function Method() {
  const t = useTranslations('Home.Method');
  const { getVariants, getContainerVariants } = useMotionSafe();
  const [currentSlide, setCurrentSlide] = useState(0);
  const dragRef = useRef<HTMLDivElement>(null);

  const slides = [
    { statement: t('slide1Statement'), policy: t('slide1Policy') },
    { statement: t('slide2Statement'), policy: t('slide2Policy') },
    { statement: t('slide3Statement'), policy: t('slide3Policy') },
    { statement: t('slide4Statement'), policy: t('slide4Policy') },
    { statement: t('slide5Statement'), policy: t('slide5Policy') },
  ];

  const nextSlide = () => setCurrentSlide((p) => (p + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((p) => (p - 1 + slides.length) % slides.length);

  return (
    <Section withGlow>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={getContainerVariants(staggerContainer)}
        className="space-y-10"
      >
        {/* Header */}
        <motion.div variants={getVariants(fadeInUp)}>
          <span className="text-label text-cyan-fresh/60 block mb-3">{t('sectionLabel')}</span>
          <h2 className="text-h2 text-white/90">{t('title')}</h2>
        </motion.div>

        {/* Slider */}
        <motion.div variants={getVariants(fadeInUp)} className="relative">
          <div
            ref={dragRef}
            className="overflow-hidden rounded-[var(--radius-bento-lg)]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={snapTransition}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.1}
                onDragEnd={(_, info) => {
                  if (info.offset.x > 100) prevSlide();
                  if (info.offset.x < -100) nextSlide();
                }}
              >
                <BentoTile variant="accent" hover={false} className="min-h-[280px] lg:min-h-[320px] flex flex-col justify-center">
                  <div className="max-w-[700px] mx-auto text-center">
                    {/* Statement */}
                    <h3 className="text-h2 lg:text-h1 text-white font-heading mb-6">
                      {slides[currentSlide].statement}
                    </h3>

                    {/* Operational rule */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-charcoal-deep/60 border border-white/[0.06] mb-4">
                      <Stamp size={14} className="text-peach-warmth/60" />
                      <span className="text-label text-peach-warmth/60">REGULĂ OPERAȚIONALĂ</span>
                    </div>

                    <p className="text-body-lg text-white/50 max-w-[560px] mx-auto">
                      {slides[currentSlide].policy}
                    </p>
                  </div>
                </BentoTile>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prevSlide}
              className="p-2 rounded-full bg-surface border border-white/[0.06] text-white/50 hover:text-white hover:border-white/[0.1] transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    i === currentSlide
                      ? 'bg-cyan-fresh w-6'
                      : 'bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="p-2 rounded-full bg-surface border border-white/[0.06] text-white/50 hover:text-white hover:border-white/[0.1] transition-colors"
              aria-label="Next slide"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}
