import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { ROUTES } from '@/lib/constants';

export function Footer() {
  const t = useTranslations('Footer');
  const nav = useTranslations('Nav');

  return (
    <footer className="relative bg-charcoal-deep border-t border-white/[0.04]">
      {/* Subtle glow decoration */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-gradient-radial from-royal-blue/[0.04] to-transparent pointer-events-none" />

      <div className="relative max-w-[1280px] mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-4 md:col-span-6 lg:col-span-4">
            <Image
              src="/brand/logo.png"
              alt="GlomaPro"
              width={140}
              height={36}
              className="h-8 w-auto mb-4"
            />
            <p className="text-sm text-white/40 max-w-[280px]">
              {t('tagline')}
            </p>
          </div>

          {/* Navigation links */}
          <div className="col-span-2 lg:col-span-2">
            <h4 className="text-label text-white/30 mb-4">{t('linksTitle')}</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href={ROUTES.home} className="text-sm text-white/50 hover:text-white transition-colors">
                  {nav('home')}
                </Link>
              </li>
              <li>
                <Link href={ROUTES.vault} className="text-sm text-white/50 hover:text-white transition-colors">
                  {nav('vault')}
                </Link>
              </li>
              <li>
                <Link href={ROUTES.about} className="text-sm text-white/50 hover:text-white transition-colors">
                  {nav('about')}
                </Link>
              </li>
              <li>
                <Link href={ROUTES.apply} className="text-sm text-white/50 hover:text-white transition-colors">
                  {nav('apply')}
                </Link>
              </li>
              <li>
                <Link href={ROUTES.contact} className="text-sm text-white/50 hover:text-white transition-colors">
                  {nav('contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="col-span-2 lg:col-span-3">
            <h4 className="text-label text-white/30 mb-4">{t('servicesTitle')}</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href={ROUTES.mediaBuying} className="text-sm text-white/50 hover:text-white transition-colors">
                  {t('mediaBuying')}
                </Link>
              </li>
              <li>
                <Link href={ROUTES.videoProduction} className="text-sm text-white/50 hover:text-white transition-colors">
                  {t('videoProduction')}
                </Link>
              </li>
              <li>
                <Link href={ROUTES.funnelCreation} className="text-sm text-white/50 hover:text-white transition-colors">
                  {t('funnelCreation')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="col-span-2 lg:col-span-3">
            <h4 className="text-label text-white/30 mb-4">{t('legalTitle')}</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href={ROUTES.legal} className="text-sm text-white/50 hover:text-white transition-colors">
                  {t('privacy')}
                </Link>
              </li>
              <li>
                <Link href={ROUTES.legal} className="text-sm text-white/50 hover:text-white transition-colors">
                  {t('cookies')}
                </Link>
              </li>
              <li>
                <Link href={ROUTES.legal} className="text-sm text-white/50 hover:text-white transition-colors">
                  {t('terms')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">{t('copyright')}</p>
        </div>
      </div>
    </footer>
  );
}
