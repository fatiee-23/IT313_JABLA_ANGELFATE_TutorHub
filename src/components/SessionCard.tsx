
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { TutoringSession } from '../types/tutoring';

type SessionCardProps = {
  session: TutoringSession;
  onPress: () => void;
};

export default function SessionCard({
  session,
  onPress,
}: SessionCardProps) {
  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`View details for ${session.title}`}
    >
      <Text style={styles.category}>{session.category}</Text>

      <Text style={styles.title}>{session.title}</Text>

      <Text style={styles.subject}>
        Subject: {session.subject}
      </Text>

      <Text style={styles.detail}>
        Tutor: {session.tutorName}
      </Text>

      <Text style={styles.detail}>
        Location: {session.location}
      </Text>

      <Text style={styles.detail}>
        Date: {session.date}
      </Text>

      <Text style={styles.detail}>
        Time: {session.startTime} - {session.endTime}
      </Text>

      <View style={styles.footer}>
        <Text style={styles.slots}>
          {session.availableSlots} slots available
        </Text>
        <Text style={styles.tapHint}>Tap to view details →</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  category: {
    color: '#3157A4',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  title: {
    color: '#202939',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subject: {
    color: '#475467',
    fontSize: 14,
    marginBottom: 8,
  },
  detail: {
    color: '#667085',
    fontSize: 13,
    marginBottom: 6,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#EAECF0',
    marginTop: 10,
    paddingTop: 10,
  },
  slots: {
    color: '#15803D',
    fontSize: 13,
    fontWeight: '600',
  },
  tapHint: {
    color: '#3157A4',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 8,
  },
});
