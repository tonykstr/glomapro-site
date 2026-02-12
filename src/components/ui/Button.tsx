'use client';

import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/cn';
import { tapScale } from '@/lib/motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'cta';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  asChild?: boolean;
}

const variantStyles = {
  primary:
    'bg-gradient-to-r from-royal-blue via-dodger-blue to-vivid-sky text-white hover:shadow-glow-blue',
  secondary:
    'border border-dodger-blue/40 text-dodger-blue hover:bg-dodger-blue/10 hover:border-dodger-blue/60',
  ghost:
    'text-white/70 hover:text-white hover:bg-white/[0.04]',
  cta:
    'bg-gradient-to-r from-royal-blue via-dodger-blue to-vivid-sky text-white hover:shadow-glow-cyan relative overflow-hidden',
};

const sizeStyles = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, children, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileTap={tapScale}
        className={cn(
          'inline-flex items-center justify-center gap-2 font-semibold rounded-[var(--radius-bento-sm)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-fresh focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal disabled:opacity-50 disabled:pointer-events-none',
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...(props as React.ComponentProps<typeof motion.button>)}
      >
        {children}
        {/* Shimmer effect for CTA variant */}
        {variant === 'cta' && (
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-700 pointer-events-none" />
        )}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
