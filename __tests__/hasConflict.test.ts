import { describe, expect, it } from '@jest/globals';
import {
  hasConflict,
  type ScheduledSession,
} from '../src/utils/hasConflict';

const bookedSession: ScheduledSession = {
  id: 1,
  subject: 'JavaScript',
  day: 'Monday',
  start_time: '09:00',
  end_time: '10:00',
};

describe('hasConflict', () => {
  it('detects overlapping schedules on the same day', () => {
    const candidate: ScheduledSession = {
      id: 2,
      subject: 'Python',
      day: 'Monday',
      start_time: '09:30',
      end_time: '10:30',
    };

    expect(hasConflict(candidate, [bookedSession])).toEqual(
      bookedSession,
    );
  });

  it('allows sessions that touch but do not overlap', () => {
    const candidate: ScheduledSession = {
      id: 2,
      subject: 'Python',
      day: 'Monday',
      start_time: '10:00',
      end_time: '11:00',
    };

    expect(hasConflict(candidate, [bookedSession])).toBeNull();
  });

  it('allows overlapping times on different days', () => {
    const candidate: ScheduledSession = {
      id: 2,
      subject: 'Python',
      day: 'Tuesday',
      start_time: '09:30',
      end_time: '10:30',
    };

    expect(hasConflict(candidate, [bookedSession])).toBeNull();
  });

  it('returns null when there are no booked sessions', () => {
    expect(hasConflict(bookedSession, [])).toBeNull();
  });

  it('returns the first conflicting session', () => {
    const secondBookedSession: ScheduledSession = {
      id: 3,
      subject: 'Database',
      day: 'Monday',
      start_time: '09:15',
      end_time: '10:15',
    };

    const candidate: ScheduledSession = {
      id: 4,
      subject: 'Networking',
      day: 'Monday',
      start_time: '09:30',
      end_time: '10:30',
    };

    expect(
      hasConflict(candidate, [bookedSession, secondBookedSession]),
    ).toEqual(bookedSession);
  });
});