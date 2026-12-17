import { StyleSheet, View } from 'react-native';
import { useFormikContext } from 'formik';
import AppModalPicker, { type PickerOption } from '../AppModalPicker';
import ErrorMessage from './ErrorMessage';
import FieldLabel from './FieldLabel';
import { theme } from '../../theme/theme';

export type AppFormPickerProps<Option extends PickerOption> = {
  name: string; label: string; placeholder: string; options: readonly Option[]; required?: boolean;
};
export default function AppFormPicker<Option extends PickerOption>({
  name, label, placeholder, options, required = false,
}: AppFormPickerProps<Option>) {
  const { values, errors, touched, setFieldValue, setFieldTouched } = useFormikContext<Record<string, string>>();
  const selected = options.find(option => option.id === values[name]) ?? null;
  const error = errors[name];
  return <View style={styles.field}>
    <FieldLabel label={label} required={required} />
    <AppModalPicker label={label} placeholder={placeholder} options={options} value={selected}
      onChange={item => {
        void setFieldValue(name, item.id);
        void setFieldTouched(name, true, false);
      }} />
    <ErrorMessage error={typeof error === 'string' ? error : undefined} visible={Boolean(touched[name])} />
  </View>;
}
const styles = StyleSheet.create({ field: { gap: theme.spacing.xs } });
