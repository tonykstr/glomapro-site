'use client';

import { useTranslations } from 'next-intl';
import { Chip } from '@/components/ui/Chip';
import { useVaultFilters, type FilterCategory } from '@/stores/vaultFilters';

interface FilterGroup {
  category: FilterCategory;
  labelKey: string;
  options: { key: string; labelKey: string }[];
}

export function VaultFilters() {
  const t = useTranslations('Vault');
  const { filters, setFilter, clearFilters } = useVaultFilters();

  const filterGroups: FilterGroup[] = [
    {
      category: 'business',
      labelKey: 'filterBusiness',
      options: [
        { key: 'ecom', labelKey: 'businessEcom' },
        { key: 'saas', labelKey: 'businessSaas' },
        { key: 'service', labelKey: 'businessService' },
        { key: 'local', labelKey: 'businessLocal' },
      ],
    },
    {
      category: 'channel',
      labelKey: 'filterChannel',
      options: [
        { key: 'meta', labelKey: 'channelMeta' },
        { key: 'google', labelKey: 'channelGoogle' },
        { key: 'tiktok', labelKey: 'channelTikTok' },
        { key: 'mixed', labelKey: 'channelMixed' },
      ],
    },
    {
      category: 'asset',
      labelKey: 'filterAsset',
      options: [
        { key: 'ugc', labelKey: 'assetUGC' },
        { key: 'founder', labelKey: 'assetFounder' },
        { key: 'studio', labelKey: 'assetStudio' },
        { key: 'static', labelKey: 'assetStatic' },
      ],
    },
    {
      category: 'outcome',
      labelKey: 'filterOutcome',
      options: [
        { key: 'roas', labelKey: 'outcomeROAS' },
        { key: 'cpl', labelKey: 'outcomeCPL' },
        { key: 'cvr', labelKey: 'outcomeCVR' },
        { key: 'revenue', labelKey: 'outcomeRevenue' },
      ],
    },
  ];

  const hasActiveFilters = Object.values(filters).some((v) => v !== null);

  return (
    <div className="space-y-4">
      {filterGroups.map((group) => (
        <div key={group.category} className="flex flex-wrap items-center gap-2">
          <span className="text-label text-white/30 mr-2">{t(group.labelKey)}</span>
          {group.options.map((opt) => (
            <Chip
              key={opt.key}
              variant="filter"
              active={filters[group.category] === opt.key}
              onClick={() => setFilter(group.category, opt.key)}
            >
              {t(opt.labelKey)}
            </Chip>
          ))}
        </div>
      ))}

      {hasActiveFilters && (
        <button
          onClick={clearFilters}
          className="text-xs text-white/40 hover:text-white/60 underline transition-colors"
        >
          {t('filterAll')} — reset
        </button>
      )}
    </div>
  );
}
