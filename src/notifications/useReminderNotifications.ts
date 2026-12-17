import { useEffect, useRef, useState } from 'react';
import type { Pet, Reminder } from '../data/types';
import {
  cancelAllNotifications, cancelNotification, scheduleReminder, setupNotifications, type NotificationStatus,
} from './notifications';

function signature(reminder: Reminder, petName: string | undefined) {
  return [petName, reminder.title, reminder.petId, reminder.type, reminder.date, reminder.time, reminder.repeat, reminder.done].join('|');
}

export function useReminderNotifications(reminders: readonly Reminder[], pets: readonly Pet[]): NotificationStatus {
  const [status, setStatus] = useState<NotificationStatus>('checking');
  const scheduled = useRef(new Map<string, { signature: string; notificationId: string | null }>());
  const queue = useRef<Promise<void>>(Promise.resolve());

  useEffect(() => {
    queue.current = queue.current.then(async () => {
      try {
        await cancelAllNotifications();
      } catch (error) {
        console.warn('[PetCare] Could not clear old notifications:', error);
      }
      setStatus(await setupNotifications());
    });
  }, []);

  useEffect(() => {
    if (status !== 'granted') return;
    queue.current = queue.current.then(async () => {
      const current = scheduled.current;
      const ids = new Set(reminders.map(reminder => reminder.id));
      for (const [reminderId, entry] of current) {
        if (!ids.has(reminderId)) {
          if (entry.notificationId) await cancelNotification(entry.notificationId);
          current.delete(reminderId);
        }
      }
      for (const reminder of reminders) {
        const petName = pets.find(pet => pet.id === reminder.petId)?.name;
        const next = signature(reminder, petName);
        const entry = current.get(reminder.id);
        if (entry?.signature === next) continue;
        if (entry?.notificationId) await cancelNotification(entry.notificationId);
        current.set(reminder.id, { signature: next, notificationId: await scheduleReminder(reminder, petName) });
      }
    }).catch(error => console.warn('[PetCare] Could not update notifications:', error));
  }, [reminders, pets, status]);

  return status;
}
