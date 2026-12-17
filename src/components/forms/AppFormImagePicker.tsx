import { StyleSheet, View } from 'react-native';
import { useFormikContext } from 'formik';
import ImageInput from '../ImageInput';
import FieldLabel from './FieldLabel';
import { theme } from '../../theme/theme';

export type AppFormImagePickerProps = { name: string; label: string };
export default function AppFormImagePicker({ name, label }: AppFormImagePickerProps) {
  const { values, setFieldValue } = useFormikContext<Record<string, string>>();
  return <View style={styles.field}>
    <FieldLabel label={label} />
    <ImageInput uri={values[name] ?? ''} label={label} onChange={uri => { void setFieldValue(name, uri); }} />
  </View>;
}
const styles = StyleSheet.create({ field: { gap: theme.spacing.xs } });
