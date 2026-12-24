
export type ScheduledSession = {
  id: number;
  subject: string;
  day: string;
  start_time: string;
  end_time: string;
};

export function hasConflict(
  candidate: ScheduledSession,
  bookedSessions: ScheduledSession[],
): ScheduledSession | null {
  for (const booked of bookedSessions) {
    if (candidate.day !== booked.day) {
      continue;
    }

    const overlaps =
      candidate.start_time < booked.end_time &&
      candidate.end_time > booked.start_time;

    if (overlaps) {
      return booked;
    }
  }

  return null;
}
