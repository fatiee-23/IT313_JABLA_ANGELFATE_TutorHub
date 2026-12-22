
import { StyleSheet, Text, View } from 'react-native';

export default function MyBookingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Bookings</Text>
      <Text style={styles.message}>
        Your booked tutoring sessions will appear here.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F5F7FB',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3157A4',
    marginBottom: 12,
  },
  message: {
    fontSize: 16,
    color: '#667085',
    textAlign: 'center',
  },
});
