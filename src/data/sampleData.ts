import type { Pet, Reminder } from './types';
import { daysFromToday } from '../utils/dates';

export const samplePets: readonly Pet[] = [
  { id: 'pet-milo', name: 'Milo', species: 'dog', breed: 'Golden Retriever', birthDate: '2021-04-12',
    photo: require('../../assets/pets/milo.jpg') },
  { id: 'pet-luna', name: 'Luna', species: 'cat', breed: 'European Shorthair', birthDate: '2019-09-03',
    photo: require('../../assets/pets/luna.jpg') },
  { id: 'pet-coco', name: 'Coco', species: 'rabbit', breed: 'Holland Lop', birthDate: '2023-02-20',
    photo: require('../../assets/pets/coco.jpg') },
];

export const sampleReminders: readonly Reminder[] = [
  { id: 'rem-1', petId: 'pet-milo', type: 'walk', title: 'Morning walk', date: daysFromToday(0), time: '07:30',
    repeat: 'daily', notes: '30 minutes around the park.', done: true },
  { id: 'rem-2', petId: 'pet-luna', type: 'medication', title: 'Deworming tablet', date: daysFromToday(0), time: '09:00',
    repeat: 'monthly', notes: 'Give with a little wet food.', done: false },
  { id: 'rem-3', petId: 'pet-coco', type: 'food', title: 'Fresh hay and vegetables', date: daysFromToday(0), time: '18:00',
    repeat: 'daily', notes: '', done: false },
  { id: 'rem-4', petId: 'pet-milo', type: 'grooming', title: 'Brush coat', date: daysFromToday(2), time: '17:00',
    repeat: 'weekly', notes: 'Check ears at the same time.', done: false },
  { id: 'rem-5', petId: 'pet-luna', type: 'vet', title: 'Annual check-up', date: daysFromToday(10), time: '14:30',
    repeat: 'yearly', notes: 'Bring the vaccination booklet.', done: false },
  { id: 'rem-6', petId: 'pet-milo', type: 'vaccine', title: 'Rabies vaccine', date: daysFromToday(-180), time: '10:00',
    repeat: 'none', notes: 'Batch RB-2291.', done: true },
  { id: 'rem-7', petId: 'pet-milo', type: 'vaccine', title: 'DHPP booster', date: daysFromToday(21), time: '11:00',
    repeat: 'none', notes: '', done: false },
  { id: 'rem-8', petId: 'pet-luna', type: 'vaccine', title: 'Feline typhus and cat flu', date: daysFromToday(-60), time: '15:00',
    repeat: 'none', notes: '', done: true },
  { id: 'rem-9', petId: 'pet-coco', type: 'vaccine', title: 'Myxomatosis vaccine', date: daysFromToday(-3), time: '10:30',
    repeat: 'none', notes: 'Overdue: call the vet.', done: false },
];
