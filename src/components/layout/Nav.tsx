'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { LanguageToggle } from '@/components/ui/LanguageToggle';
import { MobileMenu } from '@/components/layout/MobileMenu';
import { cn } from '@/lib/cn';
import { ROUTES, NAV_HEIGHT, Z_INDEX } from '@/lib/constants';
import { Menu } from 'lucide-react';

const navLinks = [
  { key: 'services', href: ROUTES.services },
  { key: 'vault', href: ROUTES.vault },
  { key: 'about', href: ROUTES.about },
  { key: 'contact', href: ROUTES.contact },
] as const;

export function Nav() {
  const t = useTranslations('Nav');
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    return scrollY.on('change', (v) => {
      setIsScrolled(v > 20);
    });
  }, [scrollY]);

  const bgOpacity = useTransform(scrollY, [0, 60], [0, 1]);

  return (
    <>
      <motion.header
        className={cn(
          'fixed top-0 left-0 right-0 transition-all duration-300',
          isScrolled ? 'border-b border-white/[0.04]' : ''
        )}
        style={{
          height: isScrolled ? 64 : NAV_HEIGHT,
          zIndex: Z_INDEX.sticky,
        }}
      >
        {/* Glass background */}
        <motion.div
          className="absolute inset-0 glass"
          style={{ opacity: bgOpacity }}
        />

        <nav className="relative h-full max-w-[1280px] mx-auto px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="relative z-10 flex-shrink-0">
            <Image
              src="/brand/logo.png"
              alt="GlomaPro"
              width={140}
              height={36}
              className="h-8 w-auto"
              priority
            />
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-200"
              >
                {t(link.key)}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-4">
            <LanguageToggle />
            <Link
              href={ROUTES.apply}
              className="px-5 py-2.5 text-sm font-semibold rounded-bento-sm bg-gradient-to-r from-royal-blue via-dodger-blue to-vivid-sky text-white hover:shadow-glow-blue transition-shadow duration-300"
            >
              {t('cta')}
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden relative z-10 p-2 text-white/70 hover:text-white"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </nav>
      </motion.header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Spacer */}
      <div style={{ height: NAV_HEIGHT }} />
    </>
  );
}
