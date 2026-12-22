
import { useQuery } from '@tanstack/react-query';
import { fetchSessions } from '../api/sessionsApi';

export function useSessions() {
  const {
    data: sessions = [],
    isLoading: loading,
    error,
    refetch,
    isRefetching,
  } = useQuery({
    queryKey: ['sessions'],
    queryFn: fetchSessions,
  });

  return {
    sessions,
    loading,
    error: error instanceof Error
      ? error.message
      : error
        ? String(error)
        : null,
    refetch,
    isRefetching,
  };
}
