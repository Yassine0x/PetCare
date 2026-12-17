import type { Reminder } from '../data/types';
import { isPast, todayISO } from '../utils/dates';

export type ReminderFilter = 'today' | 'all' | 'vaccines';
export const reminderFilters: readonly { id: ReminderFilter; label: string }[] = [
  { id: 'today', label: 'Today' },
  { id: 'all', label: 'All' },
  { id: 'vaccines', label: 'Vaccines' },
];

export function isOverdue(reminder: Reminder): boolean {
  return !reminder.done && isPast(reminder.date);
}
function byDateThenTime(a: Reminder, b: Reminder) {
  return (a.date + a.time).localeCompare(b.date + b.time);
}
export function filterReminders(reminders: readonly Reminder[], filter: ReminderFilter): Reminder[] {
  const today = todayISO();
  const matches = reminders.filter(reminder => {
    if (filter === 'today') return reminder.date === today || isOverdue(reminder);
    if (filter === 'vaccines') return reminder.type === 'vaccine';
    return true;
  });
  return matches.sort(byDateThenTime);
}
