
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
    Alert,
} from 'react-native';
import { useState } from 'react';
import { useRoute, type RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { sessions } from '../data/sessions';

export default function BookingScreen() {
  const route = useRoute<RouteProp<RootStackParamList, 'Booking'>>();
  const { sessionId } = route.params;
    const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');

  const session = sessions.find((item) => item.id === sessionId);

  if (!session) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Session not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Book a Tutoring Session</Text>

      <View style={styles.card}>

      <Text style={styles.label}>Student Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your full name"
        value={studentName}
        onChangeText={setStudentName}
        autoCapitalize="words"
      />

      <Text style={styles.label}>Student Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your email address"
        value={studentEmail}
        onChangeText={setStudentEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Pressable
        style={styles.bookButton}
        onPress={() => {
          if (!studentName.trim() || !studentEmail.trim()) {
            Alert.alert(
              'Missing Information',
              'Please enter your name and email address.'
            );
            return;
          }

          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(studentEmail.trim())) {
            Alert.alert(
              'Invalid Email',
              'Please enter a valid email address.'
            );
            return;
          }

          Alert.alert(
            'Booking Submitted',
            `Thank you, ${studentName.trim()}! Your booking request for ${session.title} has been submitted.`
          );
        }}
      >
        <Text style={styles.bookButtonText}>Book Now</Text>
      </Pressable>


        <Text style={styles.label}>Selected Session</Text>
        <Text style={styles.sessionTitle}>{session.title}</Text>
        <Text style={styles.detail}>Subject: {session.subject}</Text>
        <Text style={styles.detail}>Tutor: {session.tutorName}</Text>
        <Text style={styles.detail}>
          Date: {session.date}
        </Text>
        <Text style={styles.detail}>
          Time: {session.startTime} - {session.endTime}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    padding: 20,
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

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
    marginBottom: 16,
  },

  bookButton: {
    backgroundColor: '#3157A4',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },


});
