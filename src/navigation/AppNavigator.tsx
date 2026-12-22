
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AppTabs from './AppTabs';
import SessionDetailsScreen from '../screens/SessionDetailsScreen';
import BookingScreen from '../screens/BookingScreen';

export type RootStackParamList = {
  Tabs: undefined;
  SessionDetails: { sessionId: number };
  Booking: { sessionId: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Tabs"
        screenOptions={{
          headerStyle: { backgroundColor: '#3157A4' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
          contentStyle: { backgroundColor: '#F5F7FB' },
        }}
      >
        <Stack.Screen
          name="Tabs"
          component={AppTabs}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="SessionDetails"
          component={SessionDetailsScreen}
          options={{ title: 'Session Details' }}
        />

        <Stack.Screen
          name="Booking"
          component={BookingScreen}
          options={{ title: 'Book a Session', presentation: 'modal' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
