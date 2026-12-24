import { supabase } from '../src/services/supabase';
import {
  getMyBookings,
  createBooking,
  cancelBooking,
  checkInBooking,
} from '../src/api/bookingsApi';

jest.mock('../src/services/supabase', () => ({
  supabase: {
    from: jest.fn(),
  },
}));

const mockQuery = {
  select: jest.fn(),
  order: jest.fn(),
  insert: jest.fn(),
  single: jest.fn(),
  delete: jest.fn(),
  eq: jest.fn(),
  update: jest.fn(),
};

beforeEach(() => {
  jest.clearAllMocks();

  (supabase.from as jest.Mock).mockReturnValue(mockQuery);

  mockQuery.select.mockReturnValue(mockQuery);
  mockQuery.insert.mockReturnValue(mockQuery);
  mockQuery.delete.mockReturnValue(mockQuery);
  mockQuery.update.mockReturnValue(mockQuery);
  mockQuery.eq.mockReturnValue(mockQuery);
});

describe('getMyBookings', () => {
  test('returns bookings when the request succeeds', async () => {
    const bookings = [{ id: 1, topic: 'JavaScript' }];
    mockQuery.order.mockResolvedValue({
      data: bookings,
      error: null,
    });

    await expect(getMyBookings()).resolves.toEqual(bookings);
  });

  test('throws an error when fetching bookings fails', async () => {
    mockQuery.order.mockResolvedValue({
      data: null,
      error: { message: 'Fetch failed' },
    });

    await expect(getMyBookings()).rejects.toThrow('Fetch failed');
  });
});

describe('createBooking', () => {
  test('returns the created booking', async () => {
    const booking = { id: 1, session_id: 2, topic: 'JavaScript' };
    mockQuery.single.mockResolvedValue({
      data: booking,
      error: null,
    });

    await expect(
      createBooking(2, '1234567890', 'JavaScript basics'),
    ).resolves.toEqual(booking);

    expect(mockQuery.insert).toHaveBeenCalledWith({
      session_id: 2,
      student_id: '1234567890',
      topic: 'JavaScript basics',
    });
  });

  test('throws an error when creating a booking fails', async () => {
    mockQuery.single.mockResolvedValue({
      data: null,
      error: { message: 'Insert failed' },
    });

    await expect(
      createBooking(2, '1234567890', 'JavaScript basics'),
    ).rejects.toThrow('Insert failed');
  });
});

describe('cancelBooking', () => {
  test('cancels a booking successfully', async () => {
    mockQuery.eq.mockResolvedValue({ error: null });

    await expect(cancelBooking(1)).resolves.toBeUndefined();

    expect(mockQuery.delete).toHaveBeenCalled();
    expect(mockQuery.eq).toHaveBeenCalledWith('id', 1);
  });

  test('throws an error when cancelling a booking fails', async () => {
    mockQuery.eq.mockResolvedValue({
      error: { message: 'Delete failed' },
    });

    await expect(cancelBooking(1)).rejects.toThrow('Delete failed');
  });
});

describe('checkInBooking', () => {
  test('checks in a booking successfully', async () => {
    const booking = { id: 1, checked_in: true };
    mockQuery.single.mockResolvedValue({
      data: booking,
      error: null,
    });

    await expect(checkInBooking(1)).resolves.toEqual(booking);

    expect(mockQuery.update).toHaveBeenCalledWith({
      checked_in: true,
    });
    expect(mockQuery.eq).toHaveBeenCalledWith('id', 1);
  });

  test('throws an error when check-in fails', async () => {
    mockQuery.single.mockResolvedValue({
      data: null,
      error: { message: 'Check-in failed' },
    });

    await expect(checkInBooking(1)).rejects.toThrow(
      'Check-in failed',
    );
  });
});