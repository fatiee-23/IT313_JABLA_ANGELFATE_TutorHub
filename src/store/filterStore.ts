
import { create } from 'zustand';
import type { TutoringCategory } from '../types/tutoring';

type CategoryFilter = 'All' | TutoringCategory;

type FilterState = {
  searchText: string;
  selectedCategory: CategoryFilter;
  setSearchText: (text: string) => void;
  setSelectedCategory: (category: CategoryFilter) => void;
  clearFilters: () => void;
};

export const useFilterStore = create<FilterState>((set) => ({
  searchText: '',
  selectedCategory: 'All',

  setSearchText: (searchText) => set({ searchText }),

  setSelectedCategory: (selectedCategory) =>
    set({ selectedCategory }),

  clearFilters: () =>
    set({ searchText: '', selectedCategory: 'All' }),
}));
