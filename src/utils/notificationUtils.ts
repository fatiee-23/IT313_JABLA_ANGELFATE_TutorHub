
import * as Notifications from 'expo-notifications';

export async function requestNotificationPermission() {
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
) {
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
