
import * as Notifications from 'expo-notifications';
import { requestNotificationPermission, scheduleBookingReminder } from '../src/utils/notificationUtils';

jest.mock('expo-notifications', () => ({
  getPermissionsAsync: jest.fn(),
  requestPermissionsAsync: jest.fn(),
  scheduleNotificationAsync: jest.fn(),
  SchedulableTriggerInputTypes: {
    TIME_INTERVAL: 'timeInterval',
  },
}));

describe('notificationUtils', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('returns true when notification permission is already granted', async () => {
    (Notifications.getPermissionsAsync as jest.Mock).mockResolvedValue({
      status: 'granted',
    });

    await expect(requestNotificationPermission()).resolves.toBe(true);
    expect(Notifications.requestPermissionsAsync).not.toHaveBeenCalled();
  });

  test('requests permission when it has not been granted', async () => {
    (Notifications.getPermissionsAsync as jest.Mock).mockResolvedValue({
      status: 'undetermined',
    });
    (Notifications.requestPermissionsAsync as jest.Mock).mockResolvedValue({
      status: 'granted',
    });

    await expect(requestNotificationPermission()).resolves.toBe(true);
    expect(Notifications.requestPermissionsAsync).toHaveBeenCalledTimes(1);
  });

  test('returns false when permission is denied', async () => {
    (Notifications.getPermissionsAsync as jest.Mock).mockResolvedValue({
      status: 'denied',
    });
    (Notifications.requestPermissionsAsync as jest.Mock).mockResolvedValue({
      status: 'denied',
    });

    await expect(requestNotificationPermission()).resolves.toBe(false);
  });

  test('schedules a reminder when permission is granted', async () => {
    (Notifications.getPermissionsAsync as jest.Mock).mockResolvedValue({
      status: 'granted',
    });
    (Notifications.scheduleNotificationAsync as jest.Mock).mockResolvedValue('notification-id');

    await scheduleBookingReminder('JavaScript Basics', 60);

    expect(Notifications.scheduleNotificationAsync).toHaveBeenCalledWith({
      content: {
        title: expect.stringContaining('TutorHub Reminder'),
        body: 'Reminder: Your tutoring session "JavaScript Basics" is coming up.',
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 60,
      },
    });
  });

  test('does not schedule a reminder when permission is denied', async () => {
    (Notifications.getPermissionsAsync as jest.Mock).mockResolvedValue({
      status: 'denied',
    });
    (Notifications.requestPermissionsAsync as jest.Mock).mockResolvedValue({
      status: 'denied',
    });

    await expect(scheduleBookingReminder('JavaScript Basics')).rejects.toThrow(
      'Notification permission was not granted.',
    );

    expect(Notifications.scheduleNotificationAsync).not.toHaveBeenCalled();
  });
});
