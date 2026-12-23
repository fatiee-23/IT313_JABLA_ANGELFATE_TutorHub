
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

export async function requestNotificationPermission() {
  if (Platform.OS === 'web') {
    return false;
  }

  const { status: existingStatus } =
    await Notifications.getPermissionsAsync();

  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } =
      await Notifications.requestPermissionsAsync();

    finalStatus = status;
  }

  return finalStatus === 'granted';
}


export async function scheduleBookingReminder(
  sessionTitle: string,
  secondsFromNow = 60,
) {  if (Platform.OS === 'web') {
    throw new Error(
      'Local booking reminders require the mobile app.',
    );
  }
  const hasPermission = await requestNotificationPermission();

  if (!hasPermission) {
    throw new Error('Notification permission was not granted.');
  }

  return Notifications.scheduleNotificationAsync({
    content: {
      title: 'TutorHub Reminder 🔔',
      body: `Reminder: Your tutoring session "${sessionTitle}" is coming up.`,
      sound: true,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: secondsFromNow,
    },
  });
}
