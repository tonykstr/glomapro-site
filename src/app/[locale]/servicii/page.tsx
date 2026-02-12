import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Section } from '@/components/ui/Section';
import { BentoTile } from '@/components/ui/BentoTile';
import { ROUTES } from '@/lib/constants';
import { Target, Film, TrendingDown, ArrowRight } from 'lucide-react';

export default function ServicesPage() {
  const t = useTranslations('Services');

  const services = [
    {
      icon: Target,
      title: t('MediaBuying.title'),
      subtitle: t('MediaBuying.subtitle'),
      href: ROUTES.mediaBuying,
      color: 'text-vivid-sky',
    },
    {
      icon: Film,
      title: t('VideoProduction.title'),
      subtitle: t('VideoProduction.subtitle'),
      href: ROUTES.videoProduction,
      color: 'text-cyan-fresh',
    },
    {
      icon: TrendingDown,
      title: t('Funnel.title'),
      subtitle: t('Funnel.subtitle'),
      href: ROUTES.funnelCreation,
      color: 'text-dodger-blue',
    },
  ];

  return (
    <Section withGlow>
      <div className="space-y-12">
        <div>
          <h1 className="text-h1 text-white/90 mb-3">{t('pageTitle')}</h1>
          <p className="text-body-lg text-white/50 max-w-[600px]">{t('pageSubtitle')}</p>
        </div>

        <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4 lg:gap-6">
          {services.map((svc) => (
            <div key={svc.href} className="col-span-4 md:col-span-3 lg:col-span-4">
              <Link href={svc.href} className="block h-full">
                <BentoTile className="h-full group">
                  <svc.icon size={28} className={`${svc.color} mb-4`} />
                  <h2 className="text-h3 text-white/90 mb-2">{svc.title}</h2>
                  <p className="text-body text-white/50 mb-6">{svc.subtitle}</p>
                  <div className="flex items-center gap-2 text-sm text-white/40 group-hover:text-white/70 transition-colors">
                    <span>Detalii</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </BentoTile>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
