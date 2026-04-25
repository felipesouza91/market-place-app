import { create } from "zustand";

export interface FilterState {
  valueMin: number | null;
  valueMax: number | null;
  selectedCategories: number[];
  searchText: string;
}

interface UseFilterStore {
  appliedFilter: FilterState;
  filterState: FilterState;

  updateFilter: (props: {
    key: keyof FilterState;
    value: string | number[] | number;
  }) => void;
  resetFilter: () => void;
  applyFilters: () => void;
}

const defaultFilterValues = {
  searchText: "",
  selectedCategories: [],
  valueMax: null,
  valueMin: null,
};

export const useFilterStore = create<UseFilterStore>((set) => ({
  appliedFilter: defaultFilterValues,
  filterState: defaultFilterValues,
  updateFilter: ({ key, value }) =>
    set((oldProps) => ({
      filterState: { ...oldProps.filterState, [key]: value },
    })),
  resetFilter: () =>
    set({
      appliedFilter: defaultFilterValues,
      filterState: defaultFilterValues,
    }),
  applyFilters: () => set((state) => ({ appliedFilter: state.filterState })),
}));
