'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from '@/i18n/navigation';
import { LanguageToggle } from '@/components/ui/LanguageToggle';
import { ROUTES, Z_INDEX } from '@/lib/constants';
import { X } from 'lucide-react';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const navLinks = [
  { key: 'home', href: ROUTES.home },
  { key: 'services', href: ROUTES.services },
  { key: 'vault', href: ROUTES.vault },
  { key: 'about', href: ROUTES.about },
  { key: 'contact', href: ROUTES.contact },
] as const;

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const t = useTranslations('Nav');

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            style={{ zIndex: Z_INDEX.overlay }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-[min(320px,85vw)] bg-charcoal-deep border-l border-white/[0.06] p-6 flex flex-col"
            style={{ zIndex: Z_INDEX.modal }}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="self-end p-2 text-white/60 hover:text-white"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>

            {/* Links */}
            <nav className="flex flex-col gap-1 mt-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.key}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="block py-3 px-4 text-lg font-medium text-white/70 hover:text-white hover:bg-white/[0.04] rounded-bento-sm transition-colors"
                  >
                    {t(link.key)}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* CTA */}
            <div className="mt-8">
              <Link
                href={ROUTES.apply}
                onClick={onClose}
                className="block w-full text-center px-5 py-3 text-sm font-semibold rounded-bento-sm bg-gradient-to-r from-royal-blue via-dodger-blue to-vivid-sky text-white"
              >
                {t('cta')}
              </Link>
            </div>

            {/* Language toggle */}
            <div className="mt-auto pt-6 flex justify-center">
              <LanguageToggle />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
