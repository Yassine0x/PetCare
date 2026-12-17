import { Pressable, StyleSheet } from 'react-native';
import AppText from './AppText';
import { theme } from '../theme/theme';

export type AppButtonProps = {
  label: string; onPress: () => void; variant?: 'primary' | 'secondary' | 'danger'; disabled?: boolean;
};
export default function AppButton({ label, onPress, variant = 'primary', disabled = false }: AppButtonProps) {
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button"
      accessibilityLabel={label} accessibilityState={{ disabled }}
      style={({ pressed }) => [styles.button, { backgroundColor: theme.colors[variant] },
        pressed && !disabled && styles.pressed, disabled && styles.disabled]}>
      <AppText style={styles.label}>{label}</AppText>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  button: { minHeight: 48, padding: theme.spacing.md, borderRadius: theme.radii.small, alignItems: 'center', justifyContent: 'center' },
  label: { color: theme.colors.onPrimary, fontWeight: '600', textAlign: 'center', flexShrink: 1 },
  pressed: { opacity: 0.65 }, disabled: { opacity: 0.45 },
});
