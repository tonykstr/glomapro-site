'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { Placeholder } from './Placeholder';
import { hoverLift } from '@/lib/motion';

interface CardProps {
  title: string;
  subtitle?: string;
  metric?: string;
  tags?: string[];
  placeholderType?: 'video' | 'image' | 'clip' | 'chart';
  placeholderLabel?: string;
  onClick?: () => void;
  className?: string;
}

export function Card({
  title,
  subtitle,
  metric,
  tags,
  placeholderType = 'video',
  placeholderLabel = '(Aici video)',
  onClick,
  className,
}: CardProps) {
  return (
    <motion.div
      whileHover={hoverLift}
      onClick={onClick}
      className={cn(
        'group relative overflow-hidden rounded-[var(--radius-bento)] bg-surface border border-white/[0.06] transition-all duration-300',
        'hover:border-white/[0.1] hover:shadow-glow-cyan',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {/* Thumbnail */}
      <Placeholder
        type={placeholderType}
        label={placeholderLabel}
        aspectRatio="16/9"
        className="rounded-none rounded-t-[var(--radius-bento)]"
      />

      {/* Metric badge */}
      {metric && (
        <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-charcoal/80 backdrop-blur-sm border border-cyan-fresh/20 text-xs font-bold text-cyan-fresh">
          {metric}
        </div>
      )}

      {/* Content */}
      <div className="p-5">
        <h3 className="text-body font-semibold text-white/90 mb-1 line-clamp-2">{title}</h3>
        {subtitle && (
          <p className="text-caption text-white/40 mb-3">{subtitle}</p>
        )}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-white/[0.04] text-white/40 border border-white/[0.04]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
