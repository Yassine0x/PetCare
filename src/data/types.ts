import type { ImageSourcePropType } from 'react-native';

export type Species = 'dog' | 'cat' | 'rabbit' | 'bird';
export type Pet = {
  id: string; name: string; species: Species; breed: string;
  birthDate: string;
  photo?: ImageSourcePropType;
};

export type PetFormValues = Pick<Pet, 'name' | 'species' | 'breed' | 'birthDate'> & { photoUri: string };
export const emptyPet: PetFormValues = { name: '', species: 'dog', breed: '', birthDate: '', photoUri: '' };

export type ReminderType = 'medication' | 'food' | 'walk' | 'grooming' | 'vet' | 'vaccine';
export type Repeat = 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly';
export type Reminder = {
  id: string; petId: string; type: ReminderType; title: string;
  date: string;
  time: string;
  repeat: Repeat; notes: string; done: boolean;
};

export type ReminderFormValues = Omit<Reminder, 'id' | 'done'>;
export const emptyReminder: ReminderFormValues = {
  petId: '', type: 'medication', title: '', date: '', time: '', repeat: 'none', notes: '',
};
