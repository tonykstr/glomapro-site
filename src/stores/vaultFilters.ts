import { create } from 'zustand';

export type FilterCategory = 'business' | 'channel' | 'asset' | 'outcome';

interface VaultFiltersState {
  filters: Record<FilterCategory, string | null>;
  setFilter: (category: FilterCategory, value: string | null) => void;
  clearFilters: () => void;
}

export const useVaultFilters = create<VaultFiltersState>((set) => ({
  filters: {
    business: null,
    channel: null,
    asset: null,
    outcome: null,
  },
  setFilter: (category, value) =>
    set((state) => ({
      filters: {
        ...state.filters,
        [category]: state.filters[category] === value ? null : value,
      },
    })),
  clearFilters: () =>
    set({
      filters: { business: null, channel: null, asset: null, outcome: null },
    }),
}));
