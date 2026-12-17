import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import AppText from './AppText';
import type { IconName } from './Icon';
import { theme } from '../theme/theme';

export type DetailRowProps = { icon: IconName; label: string; value: string };
export default function DetailRow({ icon, label, value }: DetailRowProps) {
  return <View style={styles.row} accessible accessibilityLabel={label + ': ' + value}>
    <Ionicons name={icon} size={22} color={theme.colors.primary} accessible={false} />
    <View style={styles.copy}>
      <AppText variant="caption">{label}</AppText>
      <AppText>{value}</AppText>
    </View>
  </View>;
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: theme.spacing.md, paddingVertical: theme.spacing.sm },
  copy: { flex: 1 },
});
