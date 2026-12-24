
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useBookings, useCancelBooking, useCheckInBooking } from '../hooks/useBookings';
import { distanceM } from '../utils/locationUtils';
import * as Location from 'expo-location';
import { useSessions } from '../hooks/useSessions';
import { useState } from 'react';

export default function MyBookingsScreen() {
  const {
    data: bookings,
    isLoading,
    isError,
    error,
    refetch,
  } = useBookings();

  const cancelBookingMutation = useCancelBooking();
const checkInMutation = useCheckInBooking();

const {
  sessions,
  loading: sessionsLoading,
  error: sessionsError,
  refetch: refetchSessions,
} = useSessions();

const [expandedBookingId, setExpandedBookingId] = useState<number | null>(null);
  const handleCheckIn = async (booking: {
    id: number;
    session_id: number;
    checked_in: boolean;
  }) => {
    if (booking.checked_in) {
      Alert.alert('Already Checked In', 'You have already checked in.');
      return;
    }

    const session = sessions.find((item) => item.id === booking.session_id);

    if (!session) {
      Alert.alert('Session Not Found', 'Unable to find this session.');
      return;
    }

    try {
      const permission = await Location.requestForegroundPermissionsAsync();

      if (!permission.granted) {
        Alert.alert('Location Permission Needed', 'Allow location access to check in.');
        return;
      }

      const currentLocation = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const distance = distanceM(
        currentLocation.coords.latitude,
        currentLocation.coords.longitude,
        session.lat,
        session.lng,
      );

      if (distance > 200) {
        Alert.alert(
          'Too Far Away',
          `You are ${Math.round(distance)} meters from the session room. You must be within 200 meters to check in.`,
        );
        return;
      }

      await checkInMutation.mutateAsync(booking.id);
      Alert.alert('Check-In Successful', 'Your attendance is recorded.');
    } catch (error) {
      Alert.alert(
        'Check-In Failed',
        error instanceof Error ? error.message : 'Please try again.',
      );
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>My Bookings</Text>
      <Text style={styles.subtitle}>
        Tap a booking to view its details.
      </Text>

      {isLoading ? (
        <ActivityIndicator size="large" color="#3157A4" />
      ) : isError ? (
        <View>
          <Text style={styles.message}>
            {error instanceof Error ? error.message : 'Unable to load bookings.'}
          </Text>
          <Pressable onPress={() => refetch()} style={styles.button}>
            <Text style={styles.buttonText}>Retry</Text>
          </Pressable>
        </View>
      ) : !bookings || bookings.length === 0 ? (
        <Text style={styles.message}>You have no bookings yet.</Text>
      ) : (
        bookings.map((booking) => {
          const session = sessions.find((item) => item.id === booking.session_id);
          const isExpanded = expandedBookingId === booking.id;

          return (
            <View key={booking.id} style={styles.card}>
              <Pressable
                accessibilityRole="button"
                onPress={() =>
                  setExpandedBookingId(isExpanded ? null : booking.id)
                }
                style={styles.bookingHeader}
              >
                <View style={styles.headerText}>
                  <Text style={styles.sessionTitle}>
                   {session?.subject || 'Tutoring Session'}
                  </Text>
                  <Text style={styles.message}>
                    {booking.checked_in ? 'Checked in' : 'Booked'}
                  </Text>
                </View>
                <Text style={styles.expandText}>
                  {isExpanded ? 'Hide â–²' : 'Details â–¼'}
                </Text>
              </Pressable>

              {isExpanded && (
                <View style={styles.details}>
                  <Text style={styles.detailLabel}>Topic to Discuss</Text>
<Text style={styles.detailValue}>
  {booking.topic || 'Not provided'}
</Text>
                  <Text style={styles.detailLabel}>Tutor</Text>
                  <Text style={styles.detailValue}>{session?.tutor ?? 'Not available'}</Text>

                  <Text style={styles.detailLabel}>Subject</Text>
                  <Text style={styles.detailValue}>{session?.subject ?? booking.topic}</Text>

                  <Text style={styles.detailLabel}>Category</Text>
                  <Text style={styles.detailValue}>{session?.category ?? 'Not available'}</Text>

                  <Text style={styles.detailLabel}>Schedule</Text>
                  <Text style={styles.detailValue}>
                    {session ? `${session.day}, ${session.start_time} - ${session.end_time}` : 'Not available'}
                  </Text>

                  <Text style={styles.detailLabel}>Room</Text>
                  <Text style={styles.detailValue}>{session?.room ?? 'Not available'}</Text>

                  <Text style={styles.detailLabel}>Booking ID</Text>
                  <Text style={styles.detailValue}>{booking.id}</Text>

                  <Text style={styles.detailLabel}>Session ID</Text>
                  <Text style={styles.detailValue}>{booking.session_id}</Text>

                  <Text style={styles.detailLabel}>Status</Text>
                  <Text style={styles.detailValue}>
                    {booking.checked_in ? 'Checked in' : 'Booked'}
                  </Text>
                </View>
              )}

              {!booking.checked_in && (
                <Pressable
                  style={styles.checkInButton}
                  disabled={checkInMutation.isPending}
                  onPress={() => handleCheckIn(booking)}
                >
                  <Text style={styles.buttonText}>
                    {checkInMutation.isPending ? 'Checking In...' : 'Check In'}
                  </Text>
                </Pressable>
              )}

              <Pressable
                style={styles.cancelButton}
                disabled={cancelBookingMutation.isPending}
                onPress={() => {
                  Alert.alert(
                    'Cancel Booking',
                    'Are you sure you want to cancel this booking?',
                    [
                      { text: 'Keep Booking', style: 'cancel' },
                      {
                        text: 'Cancel Booking',
                        style: 'destructive',
                        onPress: async () => {
                          try {
                            await cancelBookingMutation.mutateAsync(booking.id);
                            Alert.alert('Cancelled', 'Your booking has been cancelled.');
                          } catch (error) {
                            Alert.alert(
                              'Cancellation Failed',
                              error instanceof Error ? error.message : 'Please try again.',
                            );
                          }
                        },
                      },
                    ],
                  );
                }}
              >
                <Text style={styles.buttonText}>
                  {cancelBookingMutation.isPending ? 'Cancelling...' : 'Cancel Booking'}
                </Text>
              </Pressable>
            </View>
          );
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#F5F7FB',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3157A4',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#667085',
    marginBottom: 16,
  },
  message: {
    fontSize: 14,
    color: '#667085',
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: 14,
  },
  bookingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  headerText: {
    flex: 1,
  },
  sessionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#202939',
    marginBottom: 8,
  },
  expandText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#3157A4',
  },
  details: {
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  detailLabel: {
    fontSize: 12,
    color: '#667085',
    marginTop: 8,
  },
  detailValue: {
    fontSize: 15,
    color: '#202939',
    marginTop: 3,
  },
  button: {
    backgroundColor: '#3157A4',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  checkInButton: {
    backgroundColor: '#15803D',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 16,
  },
  cancelButton: {
    backgroundColor: '#3157A4',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
