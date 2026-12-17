import { StyleSheet } from 'react-native';
import AppText from '../AppText';

export default function FieldLabel({ label, required = false }: { label: string; required?: boolean }) {
  return <AppText style={styles.label} importantForAccessibility="no" accessibilityElementsHidden>
    {label}{required ? ' *' : ''}
  </AppText>;
}
const styles = StyleSheet.create({ label: { fontWeight: '600' } });
