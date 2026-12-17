import { Platform } from 'react-native';
import { isRunningInExpoGo } from 'expo';
import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';
import type { Reminder } from '../data/types';
import { getReminderType } from '../data/options';


const CHANNEL_ID = Platform.OS === 'android' && !isRunningInExpoGo() ? 'reminders' : undefined;

export type NotificationStatus = 'checking' | 'granted' | 'denied' | 'error';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: false,
  }),
});

export async function setupNotifications(): Promise<NotificationStatus> {
  if (CHANNEL_ID) {
    try {
      await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
        name: 'Care reminders', importance: AndroidImportance.HIGH,
      });
    } catch (error) {
      console.warn('[PetCare] Could not create the Android notification channel:', error);
    }
  }
  try {
    const current = await Notifications.getPermissionsAsync();
    console.log('[PetCare] Notification permission:', current.status, '(granted: ' + current.granted + ')');
    if (current.granted) return 'granted';
    if (!current.canAskAgain) return 'denied';
    const requested = await Notifications.requestPermissionsAsync();
    console.log('[PetCare] Notification permission after asking:', requested.status);
    return requested.granted ? 'granted' : 'denied';
  } catch (error) {
    console.warn('[PetCare] Could not check notification permission:', error);
    return 'error';
  }
}

function reminderDateTime(reminder: Reminder): Date {
  const [year, month, day] = reminder.date.split('-').map(Number);
  const [hour, minute] = reminder.time.split(':').map(Number);
  return new Date(year, month - 1, day, hour, minute);
}

export function getTrigger(reminder: Reminder, now = new Date()): Notifications.NotificationTriggerInput | null {
  if (reminder.done) return null;
  const when = reminderDateTime(reminder);
  const hour = when.getHours();
  const minute = when.getMinutes();
  const channelId = CHANNEL_ID;
  const types = Notifications.SchedulableTriggerInputTypes;
  switch (reminder.repeat) {
    case 'none':
      return when > now ? { type: types.DATE, date: when, channelId } : null;
    case 'daily':
      return { type: types.DAILY, hour, minute, channelId };
    case 'weekly':
      return { type: types.WEEKLY, weekday: when.getDay() + 1, hour, minute, channelId };
    case 'monthly':
      return { type: types.MONTHLY, day: when.getDate(), hour, minute, channelId };
    case 'yearly':
      return { type: types.YEARLY, day: when.getDate(), month: when.getMonth(), hour, minute, channelId };
  }
}

export function describeNotification(reminder: Reminder, status: NotificationStatus): string {
  if (status === 'checking') return 'Checking notification permission...';
  if (status === 'denied') return 'Off: notifications are turned off in the phone settings';
  if (status === 'error') return 'Unavailable on this device right now';
  if (reminder.done) return 'None: this reminder is done';
  if (!getTrigger(reminder)) return 'None: this date and time have passed';
  return reminder.repeat === 'none' ? 'Scheduled for ' + reminder.time : 'Repeats at ' + reminder.time;
}

function contentFor(reminder: Reminder, petName: string | undefined): Notifications.NotificationContentInput {
  return {
    title: getReminderType(reminder.type).label + (petName ? ' for ' + petName : ''),
    body: reminder.title + ' · ' + reminder.time,
    data: { reminderId: reminder.id },
  };
}

export async function scheduleReminder(reminder: Reminder, petName: string | undefined): Promise<string | null> {
  const trigger = getTrigger(reminder);
  if (!trigger) return null;
  return Notifications.scheduleNotificationAsync({ content: contentFor(reminder, petName), trigger });
}

export async function cancelNotification(notificationId: string): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(notificationId);
}

export async function cancelAllNotifications(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
}

export async function sendTestNotification(reminder: Reminder, petName: string | undefined, seconds = 5): Promise<void> {
  await Notifications.scheduleNotificationAsync({
    content: contentFor(reminder, petName),
    trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds, channelId: CHANNEL_ID },
  });
}

export function listenForNotificationTaps(onOpen: (reminderId: string) => void): () => void {
  function handle(response: Notifications.NotificationResponse | null) {
    const reminderId = response?.notification.request.content.data?.reminderId;
    if (typeof reminderId === 'string') onOpen(reminderId);
  }
  void Notifications.getLastNotificationResponseAsync().then(handle);
  const subscription = Notifications.addNotificationResponseReceivedListener(handle);
  return () => subscription.remove();
}
