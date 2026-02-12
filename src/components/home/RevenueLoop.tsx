'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { Section } from '@/components/ui/Section';
import { BentoTile } from '@/components/ui/BentoTile';
import { Placeholder } from '@/components/ui/Placeholder';
import { fadeInUp, staggerContainer } from '@/lib/motion';
import { useMotionSafe } from '@/hooks/useReducedMotion';
import { Film, Target, TrendingDown } from 'lucide-react';

export function RevenueLoop() {
  const t = useTranslations('Home.RevenueLoop');
  const { prefersReduced, getVariants, getContainerVariants } = useMotionSafe();
  const [hoveredTile, setHoveredTile] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  // Tile positions for SVG filament paths (relative percentages)
  const tiles = {
    creative: { cx: 20, cy: 25 },
    traffic: { cx: 80, cy: 25 },
    conversion: { cx: 50, cy: 85 },
  };

  // Generate bezier path between two points
  const getPath = (
    x1: number, y1: number,
    x2: number, y2: number
  ) => {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const cpOffset = 15;
    return `M ${x1} ${y1} Q ${mx} ${my - cpOffset} ${x2} ${y2}`;
  };

  const paths = [
    {
      id: 'creative-traffic',
      d: getPath(tiles.creative.cx, tiles.creative.cy, tiles.traffic.cx, tiles.traffic.cy),
      from: 'creative',
      to: 'traffic',
    },
    {
      id: 'traffic-conversion',
      d: getPath(tiles.traffic.cx, tiles.traffic.cy, tiles.conversion.cx, tiles.conversion.cy),
      from: 'traffic',
      to: 'conversion',
    },
    {
      id: 'conversion-creative',
      d: getPath(tiles.conversion.cx, tiles.conversion.cy, tiles.creative.cx, tiles.creative.cy),
      from: 'conversion',
      to: 'creative',
    },
  ];

  return (
    <Section id="revenue-loop">
      <motion.div
        ref={sectionRef}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={getContainerVariants(staggerContainer)}
        className="space-y-12"
      >
        {/* Header */}
        <motion.div variants={getVariants(fadeInUp)} className="text-center">
          <span className="text-label text-cyan-fresh/60 block mb-3">{t('sectionLabel')}</span>
          <h2 className="text-h2 text-white/90">{t('title')}</h2>
        </motion.div>

        {/* Canvas area */}
        <motion.div
          variants={getVariants(fadeInUp)}
          className="relative"
        >
          {/* SVG Filaments overlay */}
          <svg
            ref={svgRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            style={{ zIndex: 1 }}
          >
            <defs>
              <linearGradient id="filament-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0050ff" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#0caeff" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#0bf6dc" stopOpacity="0.6" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="0.5" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {paths.map((path) => (
              <g key={path.id}>
                {/* Base path */}
                <motion.path
                  d={path.d}
                  fill="none"
                  stroke="url(#filament-gradient)"
                  strokeWidth={hoveredTile && (hoveredTile === path.from || hoveredTile === path.to) ? 0.4 : 0.2}
                  strokeOpacity={hoveredTile && (hoveredTile === path.from || hoveredTile === path.to) ? 1 : 0.5}
                  filter="url(#glow)"
                  initial={{ pathLength: 0 }}
                  animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
                  transition={{ duration: 1.5, ease: 'easeInOut', delay: 0.5 }}
                />

                {/* Animated droplets */}
                {!prefersReduced && isInView && [0, 1, 2].map((dropletIdx) => (
                  <motion.circle
                    key={`${path.id}-droplet-${dropletIdx}`}
                    r={0.6}
                    fill="#0bf6dc"
                    filter="url(#glow)"
                    opacity={0.8}
                    initial={{ offsetDistance: '0%' }}
                    animate={{ offsetDistance: '100%' }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'linear',
                      delay: dropletIdx * 1,
                    }}
                    style={{
                      offsetPath: `path('${path.d}')`,
                    }}
                  />
                ))}
              </g>
            ))}
          </svg>

          {/* Tile grid */}
          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4 lg:gap-6 relative z-10 min-h-[500px] lg:min-h-[600px] items-start">
            {/* Creative tile - top left */}
            <div
              className="col-span-4 md:col-span-3 lg:col-span-5"
              onMouseEnter={() => setHoveredTile('creative')}
              onMouseLeave={() => setHoveredTile(null)}
            >
              <BentoTile
                variant={hoveredTile === 'creative' ? 'accent' : 'default'}
                className="h-full"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-[var(--radius-bento-sm)] bg-gradient-to-br from-royal-blue/20 to-cyan-fresh/10 flex items-center justify-center">
                    <Film size={20} className="text-cyan-fresh" />
                  </div>
                  <h3 className="text-h3 font-heading text-white/90">{t('tileCreative')}</h3>
                </div>
                <Placeholder type="video" label="(Aici micro-video creative — 2-3s loop)" aspectRatio="16/9" className="mb-4" />
                <ul className="space-y-2 text-sm text-white/50">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-fresh/40" />
                    {t('creativeMetric1')}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-fresh/40" />
                    {t('creativeMetric2')}
                  </li>
                </ul>
              </BentoTile>
            </div>

            {/* Traffic tile - top right */}
            <div
              className="col-span-4 md:col-span-3 lg:col-span-5 lg:col-start-8"
              onMouseEnter={() => setHoveredTile('traffic')}
              onMouseLeave={() => setHoveredTile(null)}
            >
              <BentoTile
                variant={hoveredTile === 'traffic' ? 'accent' : 'default'}
                className="h-full"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-[var(--radius-bento-sm)] bg-gradient-to-br from-dodger-blue/20 to-vivid-sky/10 flex items-center justify-center">
                    <Target size={20} className="text-vivid-sky" />
                  </div>
                  <h3 className="text-h3 font-heading text-white/90">{t('tileTraffic')}</h3>
                </div>
                <Placeholder type="image" label="(Aici ad feed mosaic — carduri abstracte animate)" aspectRatio="16/9" className="mb-4" />
                <ul className="space-y-2 text-sm text-white/50">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-vivid-sky/40" />
                    {t('trafficMetric1')}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-vivid-sky/40" />
                    {t('trafficMetric2')}
                  </li>
                </ul>
              </BentoTile>
            </div>

            {/* Conversion tile - bottom center */}
            <div
              className="col-span-4 md:col-span-4 md:col-start-2 lg:col-span-6 lg:col-start-4"
              onMouseEnter={() => setHoveredTile('conversion')}
              onMouseLeave={() => setHoveredTile(null)}
            >
              <BentoTile
                variant={hoveredTile === 'conversion' ? 'accent' : 'default'}
                className="h-full"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-[var(--radius-bento-sm)] bg-gradient-to-br from-cyan-fresh/20 to-dodger-blue/10 flex items-center justify-center">
                    <TrendingDown size={20} className="text-cyan-fresh" />
                  </div>
                  <h3 className="text-h3 font-heading text-white/90">{t('tileConversion')}</h3>
                </div>
                <Placeholder type="chart" label="(Aici funnel liquid glass — particule comprimându-se)" aspectRatio="21/9" className="mb-4" />
                <ul className="space-y-2 text-sm text-white/50">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-fresh/40" />
                    {t('conversionMetric1')}
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-fresh/40" />
                    {t('conversionMetric2')}
                  </li>
                </ul>
              </BentoTile>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}
