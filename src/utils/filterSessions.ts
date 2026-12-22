
import type { TutoringSession, TutoringCategory } from '../types/tutoring';

type CategoryFilter = 'All' | TutoringCategory;

type FilterOptions = {
  searchText: string;
  selectedCategory: CategoryFilter;
};

export function filterSessions(
  sessions: TutoringSession[],
  { searchText, selectedCategory }: FilterOptions,
): TutoringSession[] {
  const query = searchText.trim().toLowerCase();

  return sessions.filter((session) => {
    const matchesSearch =
      session.subject.toLowerCase().includes(query) ||
      session.tutor.toLowerCase().includes(query) ||
      session.description.toLowerCase().includes(query);

    const matchesCategory =
      selectedCategory === 'All' ||
      session.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });
}

