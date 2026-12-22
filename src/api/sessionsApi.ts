
import { supabase } from '../services/supabase';
import type { TutoringSession } from '../types/tutoring';

export async function fetchSessions(): Promise<TutoringSession[]> {
  const { data, error } = await supabase
    .from('sessions')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data as TutoringSession[];
}
