'use client';

import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/cn';

export function LanguageToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: 'ro' | 'en') => {
    if (newLocale === locale) return;
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div className="flex items-center rounded-full bg-surface border border-white/[0.06] p-0.5">
      <button
        onClick={() => switchLocale('ro')}
        className={cn(
          'px-3 py-1 text-xs font-semibold rounded-full transition-all duration-200',
          locale === 'ro'
            ? 'bg-gradient-to-r from-royal-blue to-dodger-blue text-white'
            : 'text-white/50 hover:text-white/80'
        )}
        aria-label="Schimbă limba în română"
      >
        RO
      </button>
      <button
        onClick={() => switchLocale('en')}
        className={cn(
          'px-3 py-1 text-xs font-semibold rounded-full transition-all duration-200',
          locale === 'en'
            ? 'bg-gradient-to-r from-royal-blue to-dodger-blue text-white'
            : 'text-white/50 hover:text-white/80'
        )}
        aria-label="Switch language to English"
      >
        EN
      </button>
    </div>
  );
}
