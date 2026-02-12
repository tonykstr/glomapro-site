'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/cn';
import { snapTransition } from '@/lib/motion';

interface ChipProps {
  children: React.ReactNode;
  variant?: 'filter' | 'proof' | 'tag';
  active?: boolean;
  expandedContent?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export function Chip({
  children,
  variant = 'tag',
  active = false,
  expandedContent,
  onClick,
  className,
}: ChipProps) {
  const isInteractive = variant === 'filter' || variant === 'proof';

  return (
    <motion.div layout className={cn('inline-flex flex-col', className)}>
      <motion.button
        layout
        onClick={onClick}
        disabled={!isInteractive}
        className={cn(
          'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200',
          isInteractive && 'cursor-pointer',
          active
            ? 'bg-gradient-to-r from-royal-blue to-dodger-blue text-white shadow-glow-blue'
            : 'bg-surface-elevated text-white/60 border border-white/[0.06] hover:text-white/80 hover:border-white/[0.1]',
          !isInteractive && 'cursor-default'
        )}
      >
        {children}
      </motion.button>

      {/* Expanded content for proof chips */}
      <AnimatePresence>
        {variant === 'proof' && active && expandedContent && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: 8 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={snapTransition}
            className="overflow-hidden"
          >
            <div className="p-4 rounded-[var(--radius-bento-sm)] bg-surface border border-white/[0.06] text-sm text-white/60">
              {expandedContent}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
