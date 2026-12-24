
import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { TutoringSession } from '../types/tutoring';

type SessionCardProps = {
  session: TutoringSession;
  onPress: () => void;
  booked?: boolean;
  conflict?: boolean;
};

function SessionCard({
  session,
  onPress,
  booked = false,
  conflict = false,
}: SessionCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed ? styles.cardPressed : null,
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`View details for ${session.subject}`}
    >
      <View style={styles.header}>
        <View
          style={[styles.initial, { backgroundColor: session.color }]}
        >
          <Text style={styles.initialText}>
            {session.subject.charAt(0).toUpperCase()}
          </Text>
        </View>

        <View style={styles.heading}>
          <Text style={styles.title}>{session.subject}</Text>
          <Text style={styles.category}>{session.category}</Text>

          {booked && (
            <Text style={styles.bookedBadge}>Booked</Text>
          )}

          {conflict && (
            <Text style={styles.conflictBadge}>Conflict</Text>
          )}
        </View>
      </View>

      <Text style={styles.detail}>Tutor: {session.tutor}</Text>
      <Text style={styles.detail}>Day: {session.day}</Text>
      <Text style={styles.detail}>
        Time: {session.start_time} - {session.end_time}
      </Text>
      <Text style={styles.detail}>Room: {session.room}</Text>

      <Text style={styles.description} numberOfLines={2}>
        {session.description}
      </Text>

      <View style={styles.footer}>
        <Text style={styles.slots}>
          {session.seats} seats available
        </Text>
        <Text style={styles.tapHint}>Tap to view details</Text>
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
    elevation: 2,
  },
  cardPressed: {
    opacity: 0.8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  initial: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  initialText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  heading: {
    flex: 1,
  },
  title: {
    color: '#202939',
    fontSize: 18,
    fontWeight: 'bold',
  },
  category: {
    color: '#667085',
    fontSize: 12,
    marginTop: 4,
  },
  detail: {
    color: '#475467',
    fontSize: 13,
    marginBottom: 6,
  },
  description: {
    color: '#475467',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#EAECF0',
    marginTop: 12,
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
  bookedBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#DCFCE7',
    color: '#166534',
    fontSize: 12,
    fontWeight: 'bold',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 6,
  },
  conflictBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FEE2E2',
    color: '#B91C1C',
    fontSize: 12,
    fontWeight: 'bold',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 6,
  },
});

export default memo(SessionCard);
