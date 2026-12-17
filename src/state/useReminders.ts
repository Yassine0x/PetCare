import { useState } from 'react';
import type { Reminder, ReminderFormValues } from '../data/types';
import { sampleReminders } from '../data/sampleData';
import { createId } from '../utils/ids';

export function useReminders() {
  const [reminders, setReminders] = useState<Reminder[]>(() => [...sampleReminders]);

  function getReminder(id: string) {
    return reminders.find(reminder => reminder.id === id);
  }
  function createReminder(values: ReminderFormValues): Reminder {
    const reminder: Reminder = { ...values, id: createId('rem'), done: false };
    setReminders(current => [reminder, ...current]);
    return reminder;
  }
  function updateReminder(id: string, values: ReminderFormValues) {
    setReminders(current => current.map(reminder => (reminder.id === id ? { ...reminder, ...values } : reminder)));
  }
  function deleteReminder(id: string) {
    setReminders(current => current.filter(reminder => reminder.id !== id));
  }
  function toggleDone(id: string) {
    setReminders(current => current.map(reminder =>
      (reminder.id === id ? { ...reminder, done: !reminder.done } : reminder)));
  }
  return { reminders, getReminder, createReminder, updateReminder, deleteReminder, toggleDone };
}
