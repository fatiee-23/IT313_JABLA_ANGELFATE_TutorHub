import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  cancelBooking,
  checkInBooking,
  createBooking,
  getMyBookings,
} from '../api/bookingsApi';

export function useBookings() {
  return useQuery({
    queryKey: ['bookings'],
    queryFn: getMyBookings,
  });
}

export function useCreateBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      sessionId,
      studentId,
      topic,
    }: {
      sessionId: number;
      studentId: string;
      topic: string;
    }) => createBooking(sessionId, studentId, topic),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['bookings'],
      });
    },
  });
}

export function useCancelBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (bookingId: number) => cancelBooking(bookingId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['bookings'],
      });
    },
  });
}

export function useCheckInBooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (bookingId: number) =>
      checkInBooking(bookingId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ['bookings'],
      });
    },
  });
}
