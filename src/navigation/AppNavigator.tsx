
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Linking from 'expo-linking';

import AppTabs from './AppTabs';
import SessionDetailsScreen from '../screens/SessionDetailsScreen';
import BookingScreen from '../screens/BookingScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import SplashScreen from '../screens/SplashScreen';
import { useAuth } from '../context/AuthContext';

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Register: undefined;
  Tabs: undefined;
  SessionDetails: { sessionId: number };
  Booking: { sessionId: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const linking = {
  prefixes: [Linking.createURL('/'), 'tutorhub://'],
  config: {
    screens: {
      Login: 'login',
      Register: 'register',
      Tabs: 'tabs',
      SessionDetails: 'session/:sessionId',
      Booking: 'booking/:sessionId',
    },
  },
};

export default function AppNavigator() {
  const { session, loading } = useAuth();

  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#3157A4' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
          contentStyle: { backgroundColor: '#F5F7FB' },
        }}
      >
        {loading ? (
          <Stack.Screen
            name="Splash"
            component={SplashScreen}
            options={{ headerShown: false }}
          />
        ) : !session ? (
          <>
            <Stack.Screen
              name="Login"
              component={LoginScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Register"
              component={RegisterScreen}
              options={{ headerShown: false }}
            />
          </>
        ) : (
          <>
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
              options={{
                title: 'Book a Session',
                presentation: 'modal',
              }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
