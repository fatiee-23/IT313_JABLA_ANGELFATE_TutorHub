
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  Alert,
  ScrollView,
} from 'react-native';
import { useState } from 'react';
import { useRoute, type RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { sessions } from '../data/sessions';
import { useCreateBooking } from '../hooks/useBookings';
import { useAuth } from '../context/AuthContext';
import { scheduleBookingReminder } from '../utils/notificationUtils';
export default function BookingScreen() {
  const route = useRoute<RouteProp<RootStackParamList, 'Booking'>>();
  const { sessionId } = route.params;
  const { session: authSession } = useAuth();
const createBookingMutation = useCreateBooking();

  const [studentId, setStudentId] = useState('');
  const [topic, setTopic] = useState('');
  const [studentIdError, setStudentIdError] = useState('');
  const [topicError, setTopicError] = useState('');

  const session = sessions.find((item) => item.id === sessionId);

  if (!session) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Session not found</Text>
      </View>
    );
  }

  const handleBooking = async () => {
  const cleanStudentId = studentId.trim();
  const cleanTopic = topic.trim();

  const validStudentId = /^\d{10}$/.test(cleanStudentId);
  const validTopic = cleanTopic.length >= 5;

  setStudentIdError(
    validStudentId
      ? ''
      : 'Student ID must contain exactly 10 digits.'
  );

  setTopicError(
    validTopic
      ? ''
      : 'Topic must contain at least 5 characters.'
  );

  if (!validStudentId || !validTopic) {
    return;
  }

  if (!authSession?.user) {
    Alert.alert('Login Required', 'Please log in to book a session.');
    return;
  }

  try {
   
    await createBookingMutation.mutateAsync({
      sessionId,
      studentId: cleanStudentId,
      topic: cleanTopic,
    });

    try {
      await scheduleBookingReminder(session.subject, 60);
    } catch (notificationError) {
      console.warn('Could not schedule reminder:', notificationError);
    }

    Alert.alert(
      'Booking Confirmed',
      `Your booking request for ${session.subject} has been saved. A reminder is scheduled in 1 minute if notifications are enabled.`,
    );

  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Please try again.';

    Alert.alert('Booking Failed', message);
  }
};

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Book a Tutoring Session</Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Selected Session</Text>
        <Text style={styles.sessionTitle}>{session.subject}</Text>
        <Text style={styles.detail}>Category: {session.category}</Text>
        <Text style={styles.detail}>Tutor: {session.tutor}</Text>
        <Text style={styles.detail}>Day: {session.day}</Text>
        <Text style={styles.detail}>
          Time: {session.start_time} - {session.end_time}
        </Text>
        <Text style={styles.detail}>Room: {session.room}</Text>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Booking Information</Text>

        <Text style={styles.label}>Student ID</Text>
        <TextInput
          style={[styles.input, studentIdError ? styles.inputError : null]}
          placeholder="Enter your 10-digit Student ID"
          value={studentId}
          onChangeText={(value) => {
            setStudentId(value);
            if (studentIdError) setStudentIdError('');
          }}
          keyboardType="number-pad"
          maxLength={10}
        />
        {studentIdError ? (
          <Text style={styles.errorText}>{studentIdError}</Text>
        ) : null}

        <Text style={styles.label}>Topic to Discuss</Text>
        <TextInput
          style={[
            styles.input,
            styles.topicInput,
            topicError ? styles.inputError : null,
          ]}
          placeholder="What would you like help with?"
          value={topic}
          onChangeText={(value) => {
            setTopic(value);
            if (topicError) setTopicError('');
          }}
          multiline
          textAlignVertical="top"
          maxLength={200}
        />
        {topicError ? (
          <Text style={styles.errorText}>{topicError}</Text>
        ) : null}

        <Pressable
  style={({ pressed }) => [
    styles.bookButton,
    pressed ? styles.bookButtonPressed : null,
    createBookingMutation.isPending ? { opacity: 0.6 } : null,
  ]}
  onPress={handleBooking}
  disabled={createBookingMutation.isPending}
>
  <Text style={styles.bookButtonText}>
    {createBookingMutation.isPending ? 'Booking...' : 'Book Session'}
  </Text>
</Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3157A4',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#202939',
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#667085',
    marginBottom: 8,
  },
  sessionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#202939',
    marginBottom: 12,
  },
  detail: {
    fontSize: 14,
    color: '#475467',
    marginBottom: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 16,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
    marginBottom: 6,
    color: '#202939',
  },
  topicInput: {
    minHeight: 90,
  },
  inputError: {
    borderColor: '#D92D20',
  },
  errorText: {
    color: '#D92D20',
    fontSize: 12,
    marginBottom: 14,
  },
  bookButton: {
    backgroundColor: '#3157A4',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  bookButtonPressed: {
    opacity: 0.8,
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
