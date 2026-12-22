
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import SessionDetailsScreen from '../screens/SessionDetailsScreen';
import BookingScreen from '../screens/BookingScreen';

export type RootStackParamList = {
  Home: undefined;
  SessionDetails: { sessionId: string };
  Booking: { sessionId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#3157A4' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
          contentStyle: { backgroundColor: '#F5F7FB' },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'TutorHub' }}
        />

        <Stack.Screen
          name="SessionDetails"
          component={SessionDetailsScreen}
          options={{ title: 'Session Details' }}
        />

        <Stack.Screen
          name="Booking"
          component={BookingScreen}
          options={{ title: 'Book a Session' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
