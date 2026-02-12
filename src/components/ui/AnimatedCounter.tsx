'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { cn } from '@/lib/cn';

interface AnimatedCounterProps {
  value: string;
  className?: string;
}

export function AnimatedCounter({ value, className }: AnimatedCounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayed, setDisplayed] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timeout = setTimeout(() => setDisplayed(true), 100);
      return () => clearTimeout(timeout);
    }
  }, [isInView]);

  return (
    <span
      ref={ref}
      className={cn(
        'inline-block transition-all duration-700',
        displayed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2',
        className
      )}
    >
      {value}
    </span>
  );
}
