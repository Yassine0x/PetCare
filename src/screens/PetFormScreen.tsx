import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import type { FormikHelpers } from 'formik';
import * as Yup from 'yup';
import Screen from '../components/Screen';
import AppHeader from '../components/AppHeader';
import AppText from '../components/AppText';
import AppForm from '../components/forms/AppForm';
import AppFormField from '../components/forms/AppFormField';
import AppFormPicker from '../components/forms/AppFormPicker';
import AppFormImagePicker from '../components/forms/AppFormImagePicker';
import SubmitButton from '../components/forms/SubmitButton';
import { emptyPet, type PetFormValues } from '../data/types';
import { speciesOptions } from '../data/options';
import { parseDate } from '../utils/parse';
import { todayISO } from '../utils/dates';
import { theme } from '../theme/theme';

const petSchema = Yup.object({
  name: Yup.string().trim().required('Enter a name.')
    .min(2, 'Use at least 2 characters.').max(30, 'Use at most 30 characters.'),
  species: Yup.string().required('Choose a species.').oneOf(speciesOptions.map(item => item.id), 'Choose a species.'),
  breed: Yup.string().trim().max(40, 'Use at most 40 characters.'),
  birthDate: Yup.string().required('Enter a birth date.')
    .test('valid-date', 'Enter a real date as YYYY-MM-DD, e.g. 2022-05-14.', value => parseDate(value ?? '') !== null)
    .test('not-future', 'The birth date cannot be in the future.', value => {
      const date = parseDate(value ?? '');
      return date === null || date <= todayISO();
    }),
});

const speciesPickerOptions = speciesOptions.map(item => ({ id: item.id, label: item.label, icon: item.icon }));

export type PetFormScreenProps = { onBack: () => void; onSubmit: (values: PetFormValues) => void };
export default function PetFormScreen({ onBack, onSubmit }: PetFormScreenProps) {
  function handleSubmit(values: PetFormValues, helpers: FormikHelpers<PetFormValues>) {
    try {
      const birthDate = parseDate(values.birthDate);
      if (!birthDate || birthDate > todayISO()) {
        helpers.setFieldError('birthDate', 'Enter a real past date as YYYY-MM-DD.');
        return;
      }
      onSubmit({ ...values, name: values.name.trim(), breed: values.breed.trim() || 'Unknown breed', birthDate });
    } finally {
      helpers.setSubmitting(false);
    }
  }

  return <Screen>
    <AppHeader title="New pet" onBack={onBack} />
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
        <AppText variant="caption">Fields marked * are required.</AppText>
        <AppForm<PetFormValues> initialValues={emptyPet} validationSchema={petSchema} onSubmit={handleSubmit}>
          <AppFormImagePicker name="photoUri" label="Photo (optional)" />
          <AppFormField name="name" label="Name" required placeholder="Rex" maxLength={40} autoCapitalize="words" />
          <AppFormPicker name="species" label="Species" required placeholder="Choose a species" options={speciesPickerOptions} />
          <AppFormField name="breed" label="Breed" placeholder="Labrador, mixed..." maxLength={50} autoCapitalize="words" />
          <AppFormField name="birthDate" label="Birth date (YYYY-MM-DD)" required placeholder="2022-05-14"
            keyboardType="numbers-and-punctuation" autoCorrect={false} autoCapitalize="none" maxLength={10} />
          <SubmitButton label="Add pet" />
        </AppForm>
      </ScrollView>
    </KeyboardAvoidingView>
  </Screen>;
}
const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { gap: theme.spacing.md, paddingBottom: theme.spacing.xl },
});
