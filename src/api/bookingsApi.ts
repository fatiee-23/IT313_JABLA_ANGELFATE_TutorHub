import { supabase } from '../services/supabase';

export async function getMyBookings() {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function createBooking(
  sessionId: number,
  studentId: string,
  topic: string,
) {
  const { data, error } = await supabase
    .from('bookings')
    .insert({
      session_id: sessionId,
      student_id: studentId,
      topic,
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function cancelBooking(bookingId: number) {
  const { error } = await supabase
    .from('bookings')
    .delete()
    .eq('id', bookingId);

  if (error) {
    throw new Error(error.message);
  }
}


export async function checkInBooking(bookingId: number) {
  const { data, error } = await supabase
    .from('bookings')
    .update({ checked_in: true })
    .eq('id', bookingId)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
