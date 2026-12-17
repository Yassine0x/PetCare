import type { Reminder } from '../data/types';
import { isOverdue } from './reminderFilters';

export function getVaccinations(reminders: readonly Reminder[], petId: string) {
  const vaccines = reminders.filter(reminder => reminder.petId === petId && reminder.type === 'vaccine');
  const given = vaccines.filter(item => item.done).sort((a, b) => b.date.localeCompare(a.date));
  const planned = vaccines.filter(item => !item.done).sort((a, b) => a.date.localeCompare(b.date));
  return { given, planned, next: planned[0], overdueCount: planned.filter(isOverdue).length };
}
