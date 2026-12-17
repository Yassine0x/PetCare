import type { ReminderFormValues } from '../data/types';

export type ReminderPreset = Partial<Pick<ReminderFormValues, 'petId' | 'type'>>;

export type Route =
  | { name: 'list' }
  | { name: 'detail'; reminderId: string }
  | { name: 'form'; reminderId?: string; preset?: ReminderPreset }
  | { name: 'pet'; petId: string }
  | { name: 'petForm' };
