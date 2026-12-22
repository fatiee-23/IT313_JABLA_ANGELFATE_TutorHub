import { StyleSheet, Text, View, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useRoute, type RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { sessions } from '../data/sessions';

export default function SessionDetailsScreen() {
  const route =
    useRoute<RouteProp<RootStackParamList, 'SessionDetails'>>();
      const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { sessionId } = route.params;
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
      <Text style={styles.title}>{session.title}</Text>

      <Text style={styles.detail}>
        Subject: {session.subject}
      </Text>
      <Text style={styles.detail}>
        Tutor: {session.tutorName}
      </Text>
      <Text style={styles.detail}>
        Description: {session.description}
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
      <Text style={styles.slots}>
        {session.availableSlots} slots available
      </Text>

      <Pressable
        style={styles.bookButton}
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
  bookButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

});
