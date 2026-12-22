
import { sessions } from '../data/sessions';
import type { TutoringSession } from '../types/tutoring';

export async function fetchSessions(): Promise<TutoringSession[]> {
  return sessions;
}
