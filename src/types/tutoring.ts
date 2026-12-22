
export type TutoringCategory =
  | 'Programming'
  | 'Math'
  | 'Science'
  | 'Languages'
  | 'Business';

export type TutoringSession = {
  id: number;
  subject: string;
  tutor: string;
  category: TutoringCategory;
  description: string;
  day: string;
  start_time: string;
  end_time: string;
  room: string;
  lat: number;
  lng: number;
  seats: number;
  color: string;
};
