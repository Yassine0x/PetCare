import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import AppText from './AppText';
import { theme } from '../theme/theme';

export default function Notice({ message }: { message: string | null }) {
  if (!message) return null;
  return <View style={styles.box} accessibilityLiveRegion="polite">
    <Ionicons name="checkmark-circle" size={22} color={theme.colors.success} accessible={false} />
    <AppText style={styles.text}>{message}</AppText>
  </View>;
}
const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm, padding: theme.spacing.sm + 4,
    borderRadius: theme.radii.small, backgroundColor: '#e6f2e7', borderWidth: 1, borderColor: theme.colors.success },
  text: { flex: 1, color: theme.colors.text },
});
