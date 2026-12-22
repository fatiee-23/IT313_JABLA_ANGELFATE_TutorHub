
import { useEffect, useState } from 'react';
import type { TutoringSession } from '../types/tutoring';
import { fetchSessions } from '../api/sessionsApi';

export function useSessions() {
  const [sessions, setSessions] = useState<TutoringSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadSessions() {
      try {
        const data = await fetchSessions();

        if (active) {
          setSessions(data);
        }
      } catch {
        if (active) {
          setError('Failed to load tutoring sessions.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadSessions();

    return () => {
      active = false;
    };
  }, []);

  return { sessions, loading, error };
}
