import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import AppText from './AppText';
import { theme } from '../theme/theme';

export type AppHeaderProps = { title: string; onBack?: () => void };
export default function AppHeader({ title, onBack }: AppHeaderProps) {
  return <View style={styles.row}>
    {onBack ? (
      <Pressable onPress={onBack} accessibilityRole="button" accessibilityLabel="Back" hitSlop={8}
        style={({ pressed }) => [styles.back, pressed && styles.pressed]}>
        <Ionicons name="chevron-back" size={28} color={theme.colors.primary} accessible={false} />
      </Pressable>
    ) : null}
    <AppText variant="title" style={styles.title} accessibilityRole="header" numberOfLines={2}
      maxFontSizeMultiplier={1.5}>{title}</AppText>
  </View>;
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm },
  back: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', marginLeft: -theme.spacing.sm },
  pressed: { opacity: 0.6 },
  title: { flex: 1 },
});
