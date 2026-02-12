import { cn } from '@/lib/cn';

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  withGlow?: boolean;
  narrow?: boolean;
}

export function Section({ id, children, className, withGlow = false, narrow = false }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative py-16 md:py-20 lg:py-[120px]',
        className
      )}
    >
      {withGlow && (
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-gradient-radial from-cyan-fresh/[0.04] to-transparent pointer-events-none" />
      )}

      <div
        className={cn(
          'relative mx-auto px-6 lg:px-8',
          narrow ? 'max-w-[900px]' : 'max-w-[1280px]'
        )}
      >
        {children}
      </div>
    </section>
  );
}
