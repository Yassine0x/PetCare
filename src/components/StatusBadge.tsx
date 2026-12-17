import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import type { Reminder } from '../data/types';
import { isOverdue } from '../state/reminderFilters';
import { theme } from '../theme/theme';
import { typography } from '../theme/typography';

export function getStatus(reminder: Reminder) {
  if (reminder.done) return { label: 'Done', color: theme.colors.success };
  if (isOverdue(reminder)) return { label: 'Overdue', color: theme.colors.danger };
  return { label: 'To do', color: theme.colors.primary };
}
export default function StatusBadge({ reminder }: { reminder: Reminder }) {
  const status = getStatus(reminder);
  return <View style={[styles.badge, { borderColor: status.color }]}>
    <AppText style={[styles.label, { color: status.color }]}>{status.label}</AppText>
  </View>;
}
const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', borderWidth: 1.5, borderRadius: theme.radii.pill,
    paddingHorizontal: theme.spacing.sm + 2, paddingVertical: 2 },
  label: { ...typography.caption, fontWeight: '700' },
});
