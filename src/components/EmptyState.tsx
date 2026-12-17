import { StyleSheet, View } from 'react-native';
import AppText from './AppText';
import AppButton from './AppButton';
import Icon, { type IconName } from './Icon';
import { theme } from '../theme/theme';

export type EmptyStateProps = {
  icon: IconName; title: string; message: string; actionLabel?: string; onAction?: () => void;
};
export default function EmptyState({ icon, title, message, actionLabel, onAction }: EmptyStateProps) {
  return <View style={styles.container} accessibilityLiveRegion="polite">
    <Icon name={icon} size={72} backgroundColor={theme.colors.selected} color={theme.colors.primary} />
    <AppText variant="subtitle" style={styles.center}>{title}</AppText>
    <AppText style={[styles.center, styles.message]}>{message}</AppText>
    {actionLabel && onAction ? <AppButton label={actionLabel} variant="secondary" onPress={onAction} /> : null}
  </View>;
}
const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: theme.spacing.md, padding: theme.spacing.lg },
  center: { textAlign: 'center' },
  message: { color: theme.colors.muted },
});
