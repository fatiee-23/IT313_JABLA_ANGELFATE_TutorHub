import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type ProfileState = {
  photoUri: string | null;
  fullName: string;
  studentId: string;
  courseSection: string;
  contactNumber: string;
  setPhotoUri: (uri: string | null) => void;
  updateProfile: (profile: {
    fullName: string;
    studentId: string;
    courseSection: string;
    contactNumber: string;
  }) => void;
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      photoUri: null,
      fullName: '',
      studentId: '',
      courseSection: '',
      contactNumber: '',
      setPhotoUri: (photoUri) => set({ photoUri }),
      updateProfile: (profile) => set(profile),
    }),
    {
      name: 'tutorhub:profile:v1',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
