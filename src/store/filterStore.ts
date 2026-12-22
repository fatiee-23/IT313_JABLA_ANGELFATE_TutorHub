
import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { TutoringCategory } from '../types/tutoring';

type CategoryFilter = 'All' | TutoringCategory;

type FilterState = {
  searchText: string;
  selectedCategory: CategoryFilter;
  setSearchText: (text: string) => void;
  setSelectedCategory: (category: CategoryFilter) => void;
  clearFilters: () => void;
};

export const useFilterStore = create<FilterState>()(
  persist(
    (set) => ({
      searchText: '',
      selectedCategory: 'All',
      setSearchText: (searchText) => set({ searchText }),
      setSelectedCategory: (selectedCategory) =>
        set({ selectedCategory }),
      clearFilters: () =>
        set({ searchText: '', selectedCategory: 'All' }),
    }),
    {
      name: 'tutorhub-filter',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        searchText: state.searchText,
        selectedCategory: state.selectedCategory,
      }),
    },
  ),
);
