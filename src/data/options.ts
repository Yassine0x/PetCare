import type { IconName } from '../components/Icon';
import type { Repeat, ReminderType, Species } from './types';

export const reminderTypes: readonly { id: ReminderType; label: string; icon: IconName; color: string }[] = [
  { id: 'medication', label: 'Medication', icon: 'medkit-outline', color: '#a62c2b' },
  { id: 'food', label: 'Food', icon: 'restaurant-outline', color: '#9a5a1e' },
  { id: 'walk', label: 'Walk', icon: 'walk-outline', color: '#2f6f62' },
  { id: 'grooming', label: 'Grooming', icon: 'cut-outline', color: '#6a4c93' },
  { id: 'vet', label: 'Vet visit', icon: 'medical-outline', color: '#1f5f8b' },
  { id: 'vaccine', label: 'Vaccine', icon: 'shield-checkmark-outline', color: '#2e7d32' },
];
export const repeats: readonly { id: Repeat; label: string }[] = [
  { id: 'none', label: 'Does not repeat' },
  { id: 'daily', label: 'Every day' },
  { id: 'weekly', label: 'Every week' },
  { id: 'monthly', label: 'Every month' },
  { id: 'yearly', label: 'Every year' },
];
export const speciesOptions: readonly { id: Species; label: string; icon: IconName }[] = [
  { id: 'dog', label: 'Dog', icon: 'paw' },
  { id: 'cat', label: 'Cat', icon: 'paw-outline' },
  { id: 'rabbit', label: 'Rabbit', icon: 'leaf-outline' },
  { id: 'bird', label: 'Bird', icon: 'egg-outline' },
];

export function getReminderType(id: ReminderType) {
  return reminderTypes.find(item => item.id === id) ?? reminderTypes[0];
}
export function getRepeatLabel(id: Repeat) {
  return repeats.find(item => item.id === id)?.label ?? 'Does not repeat';
}
export function getSpecies(id: Species) {
  return speciesOptions.find(item => item.id === id) ?? speciesOptions[0];
}
