import { create } from 'zustand';
import { FilterState } from './types';

interface FilterStore {
  // Current selected filters (not yet applied)
  selectedFilters: FilterState;
  // Active filters (after search button is clicked)
  activeFilters: FilterState;
  activeFilterCount: number;
  
  // Methods to update selected filters
  addSelectedFilter: (type: keyof FilterState, value: string) => void;
  removeSelectedFilter: (type: keyof FilterState, value: string) => void;
  clearSelectedFilters: () => void;
  clearSelectedFilterType: (type: keyof FilterState) => void;
  
  // Method to apply all selected filters as active filters
  applyFilters: () => void;
  
  // Calculate if there are pending changes not yet applied
  hasPendingChanges: () => boolean;
}

export const useFilterStore = create<FilterStore>((set, get) => ({
  selectedFilters: {
    categories: [],
    yearOfJudgment: [],
    courtType: [],
    author: [],
    sortBy: [],
  },
  activeFilters: {
    categories: [],
    yearOfJudgment: [],
    courtType: [],
    author: [],
    sortBy: [],
  },
  activeFilterCount: 0,

  addSelectedFilter: (type, value) =>
    set((state) => {
      // For sortBy, only allow one selection at a time
      if (type === 'sortBy') {
        const newFilters = {
          ...state.selectedFilters,
          [type]: [value], // Replace existing selection
        };
        return {
          selectedFilters: newFilters,
        };
      }
      
      // Skip if filter already exists for other types
      if (state.selectedFilters[type].includes(value)) {
        return state;
      }
      const newFilters = {
        ...state.selectedFilters,
        [type]: [...state.selectedFilters[type], value],
      };
      return {
        selectedFilters: newFilters,
      };
    }),

  removeSelectedFilter: (type, value) =>
    set((state) => {
      const newFilters = {
        ...state.selectedFilters,
        [type]: state.selectedFilters[type].filter(item => item !== value),
      };
      return {
        selectedFilters: newFilters,
      };
    }),

  clearSelectedFilters: () =>
    set({
      selectedFilters: {
        categories: [],
        yearOfJudgment: [],
        courtType: [],
        author: [],
        sortBy: [],
      },
    }),

  clearSelectedFilterType: (type) =>
    set((state) => {
      const newFilters = {
        ...state.selectedFilters,
        [type]: [],
      };
      return {
        selectedFilters: newFilters,
      };
    }),
    
  applyFilters: () =>
    set((state) => {
      const activeFilterCount = calculateActiveFilters(state.selectedFilters);
      return {
        activeFilters: JSON.parse(JSON.stringify(state.selectedFilters)),
        activeFilterCount,
      };
    }),
    
  hasPendingChanges: () => {
    const state = get();
    const types: (keyof FilterState)[] = ['categories', 'yearOfJudgment', 'courtType', 'author', 'sortBy'];
    
    for (const type of types) {
      // Check if arrays have different lengths
      if (state.selectedFilters[type].length !== state.activeFilters[type].length) {
        return true;
      }
      
      // Check if arrays have different items
      for (const item of state.selectedFilters[type]) {
        if (!state.activeFilters[type].includes(item)) {
          return true;
        }
      }
      for (const item of state.activeFilters[type]) {
        if (!state.selectedFilters[type].includes(item)) {
          return true;
        }
      }
    }
    return false;
  },
}));

// Helper function to count active filters
function calculateActiveFilters(filters: FilterState): number {
  return Object.values(filters).reduce(
    (count, filterArray) => count + filterArray.length,
    0
  );
}