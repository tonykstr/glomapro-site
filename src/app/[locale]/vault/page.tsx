import { useTranslations } from 'next-intl';
import { Section } from '@/components/ui/Section';
import { VaultFilters } from '@/components/vault/VaultFilters';
import { VaultGrid } from '@/components/vault/VaultGrid';

export default function VaultPage() {
  const t = useTranslations('Vault');

  return (
    <Section withGlow>
      <div className="space-y-10">
        {/* Header */}
        <div>
          <h1 className="text-h1 text-white/90 mb-3">{t('pageTitle')}</h1>
          <p className="text-body-lg text-white/50 max-w-[600px]">{t('pageSubtitle')}</p>
        </div>

        {/* Filters */}
        <VaultFilters />

        {/* Grid */}
        <VaultGrid />
      </div>
    </Section>
  );
}
