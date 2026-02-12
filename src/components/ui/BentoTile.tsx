'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { hoverLift } from '@/lib/motion';

interface BentoTileProps {
  children: React.ReactNode;
  span?: { cols?: number; rows?: number };
  variant?: 'default' | 'glass' | 'accent' | 'dark';
  noise?: boolean;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

const variantStyles = {
  default: 'bg-surface border border-white/[0.06]',
  glass: 'glass-light',
  accent: 'bg-surface border border-cyan-fresh/20 glow-border-cyan',
  dark: 'bg-charcoal-deep border border-white/[0.04]',
};

export function BentoTile({
  children,
  span,
  variant = 'default',
  noise = true,
  className,
  hover = true,
  onClick,
}: BentoTileProps) {
  return (
    <motion.div
      whileHover={hover ? hoverLift : undefined}
      onClick={onClick}
      className={cn(
        'relative overflow-hidden rounded-[var(--radius-bento)] p-6 lg:p-8',
        variantStyles[variant],
        onClick && 'cursor-pointer',
        span?.cols && `col-span-${span.cols}`,
        span?.rows && `row-span-${span.rows}`,
        className
      )}
      style={{
        gridColumn: span?.cols ? `span ${span.cols}` : undefined,
        gridRow: span?.rows ? `span ${span.rows}` : undefined,
      }}
    >
      {/* Noise overlay */}
      {noise && (
        <div
          className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: 'url(/textures/noise.svg)',
            backgroundRepeat: 'repeat',
          }}
        />
      )}

      {/* Top-left highlight */}
      <div className="absolute top-0 left-0 w-[50%] h-[50%] bg-gradient-radial from-white/[0.02] to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
