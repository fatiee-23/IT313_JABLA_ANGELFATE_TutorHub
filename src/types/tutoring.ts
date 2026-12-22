
export type TutoringCategory =
  | 'Programming'
  | 'Mathematics'
  | 'Database'
  | 'Networking'
  | 'General';

export type TutoringSession = {
  id: string;
  title: string;
  subject: string;
  category: TutoringCategory;
  tutorName: string;
  description: string;
  location: string;
  date: string;
  startTime: string;
  endTime: string;
  availableSlots: number;
};
