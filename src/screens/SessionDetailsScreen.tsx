
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
  Pressable,
} from 'react-native';
import {
  useNavigation,
  useRoute,
  type RouteProp,
} from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { useSessions } from '../hooks/useSessions';

export default function SessionDetailsScreen() {
  const route =
    useRoute<RouteProp<RootStackParamList, 'SessionDetails'>>();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const { sessionId } = route.params;
  const { sessions, loading, error, refetch } = useSessions();

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#3157A4" />
        <Text style={styles.detail}>Loading session...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Unable to load session</Text>
        <Text style={styles.detail}>{error}</Text>
        <Pressable style={styles.bookButton} onPress={() => void refetch()}>
          <Text style={styles.bookButtonText}>Retry</Text>
        </Pressable>
      </View>
    );
  }

  const session = sessions.find((item) => item.id === sessionId);

  if (!session) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Session not found</Text>
        <Text style={styles.detail}>
          This tutoring session is unavailable.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.category}>{session.category}</Text>
      <Text style={styles.title}>{session.subject}</Text>

      <Text style={styles.detail}>Tutor: {session.tutor}</Text>
      <Text style={styles.detail}>
        Description: {session.description}
      </Text>
      <Text style={styles.detail}>Day: {session.day}</Text>
      <Text style={styles.detail}>
        Time: {session.start_time} - {session.end_time}
      </Text>
      <Text style={styles.detail}>Room: {session.room}</Text>

      <Text style={styles.slots}>
        {session.seats} seats available
      </Text>

      <Pressable
        style={({ pressed }) => [
          styles.bookButton,
          pressed ? styles.bookButtonPressed : null,
        ]}
        onPress={() =>
          navigation.navigate('Booking', { sessionId: session.id })
        }
      >
        <Text style={styles.bookButtonText}>Book Session</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    padding: 20,
  },
  category: {
    color: '#3157A4',
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#202939',
    marginBottom: 20,
  },
  detail: {
    fontSize: 15,
    color: '#475467',
    lineHeight: 24,
    marginBottom: 12,
  },
  slots: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#15803D',
    marginTop: 8,
  },
  bookButton: {
    backgroundColor: '#3157A4',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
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
