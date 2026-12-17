import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import type { FormikHelpers } from 'formik';
import * as Yup from 'yup';
import Screen from '../components/Screen';
import AppHeader from '../components/AppHeader';
import AppText from '../components/AppText';
import EmptyState from '../components/EmptyState';
import AppForm from '../components/forms/AppForm';
import AppFormField from '../components/forms/AppFormField';
import AppFormPicker from '../components/forms/AppFormPicker';
import SubmitButton from '../components/forms/SubmitButton';
import { emptyReminder, type Pet, type Reminder, type ReminderFormValues } from '../data/types';
import type { ReminderPreset } from '../navigation/routes';
import { getSpecies, reminderTypes, repeats } from '../data/options';
import { parseDate, parseTime } from '../utils/parse';
import { todayISO } from '../utils/dates';
import { theme } from '../theme/theme';

function makeReminderSchema(petIds: string[]) {
  return Yup.object({
    title: Yup.string().trim().required('Enter a title.')
      .min(2, 'Use at least 2 characters.').max(60, 'Use at most 60 characters.'),
    petId: Yup.string().required('Choose a pet.').oneOf(petIds, 'Choose a pet.'),
    type: Yup.string().required('Choose a type.').oneOf(reminderTypes.map(type => type.id), 'Choose a type.'),
    date: Yup.string().required('Enter a date.')
      .test('valid-date', 'Enter a real date as YYYY-MM-DD, e.g. ' + todayISO() + '.', value => parseDate(value ?? '') !== null),
    time: Yup.string().required('Enter a time.')
      .test('valid-time', 'Enter a 24-hour time as HH:mm, e.g. 08:30.', value => parseTime(value ?? '') !== null),
    repeat: Yup.string().required('Choose how often it repeats.').oneOf(repeats.map(repeat => repeat.id), 'Choose how often it repeats.'),
    notes: Yup.string().trim().max(300, 'Use at most 300 characters.'),
  });
}

const typeOptions = reminderTypes.map(type => ({ id: type.id, label: type.label, icon: type.icon, color: type.color }));
const repeatOptions = repeats.map(repeat => ({ id: repeat.id, label: repeat.label, icon: 'repeat-outline' as const }));

export type ReminderFormScreenProps = {
  mode: 'create' | 'edit'; reminder?: Reminder; pets: readonly Pet[]; preset?: ReminderPreset;
  onBack: () => void; onSubmit: (values: ReminderFormValues) => void;
};
export default function ReminderFormScreen({ mode, reminder, pets, preset, onBack, onSubmit }: ReminderFormScreenProps) {
  if (mode === 'edit' && !reminder) {
    return <Screen>
      <AppHeader title="Edit reminder" onBack={onBack} />
      <EmptyState icon="search-outline" title="Reminder not found" message="It may have been deleted."
        actionLabel="Back" onAction={onBack} />
    </Screen>;
  }
  const petOptions = pets.map(pet => ({ id: pet.id, label: pet.name + ' (' + pet.breed + ')', icon: getSpecies(pet.species).icon }));
  const reminderSchema = makeReminderSchema(pets.map(pet => pet.id));
  const initialValues: ReminderFormValues = reminder
    ? { petId: reminder.petId, type: reminder.type, title: reminder.title, date: reminder.date,
        time: reminder.time, repeat: reminder.repeat, notes: reminder.notes }
    : { ...emptyReminder, date: todayISO(), time: '09:00', ...preset };

  function handleSubmit(values: ReminderFormValues, helpers: FormikHelpers<ReminderFormValues>) {
    try {
      const date = parseDate(values.date);
      const time = parseTime(values.time);
      if (!date || !time) {
        if (!date) helpers.setFieldError('date', 'Enter a real date as YYYY-MM-DD.');
        if (!time) helpers.setFieldError('time', 'Enter a 24-hour time as HH:mm.');
        return;
      }
      onSubmit({ ...values, title: values.title.trim(), notes: values.notes.trim(), date, time });
    } finally {
      helpers.setSubmitting(false);
    }
  }

  return <Screen>
    <AppHeader title={mode === 'edit' ? 'Edit reminder' : 'New reminder'} onBack={onBack} />
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
        <AppText variant="caption">Fields marked * are required.</AppText>
        <AppForm<ReminderFormValues> initialValues={initialValues} validationSchema={reminderSchema} onSubmit={handleSubmit}>
          <AppFormField name="title" label="Title" required placeholder="Morning walk" maxLength={80} />
          <AppFormPicker name="petId" label="Pet" required placeholder="Choose a pet" options={petOptions} />
          <AppFormPicker name="type" label="Type" required placeholder="Choose a type" options={typeOptions} />
          <AppFormField name="date" label="Date (YYYY-MM-DD)" required placeholder={todayISO()}
            keyboardType="numbers-and-punctuation" autoCorrect={false} autoCapitalize="none" maxLength={10} />
          <AppFormField name="time" label="Time (HH:mm, 24 h)" required placeholder="08:30"
            keyboardType="numbers-and-punctuation" autoCorrect={false} autoCapitalize="none" maxLength={5} />
          <AppFormPicker name="repeat" label="Repeat" required placeholder="Choose how often" options={repeatOptions} />
          <AppFormField name="notes" label="Notes" placeholder="Dose, duration, what to bring to the vet..."
            multiline numberOfLines={4} />
          <SubmitButton label={mode === 'edit' ? 'Save changes' : 'Add reminder'} />
        </AppForm>
      </ScrollView>
    </KeyboardAvoidingView>
  </Screen>;
}
const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { gap: theme.spacing.md, paddingBottom: theme.spacing.xl },
});
