import { Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import { theme } from '../theme/theme';

export type FilterChipsProps<Id extends string> = {
  options: readonly { id: Id; label: string; count?: number }[];
  selected: Id; onSelect: (id: Id) => void;
};
export default function FilterChips<Id extends string>({ options, selected, onSelect }: FilterChipsProps<Id>) {
  return <View style={styles.row} accessibilityRole="tablist">
    {options.map(option => {
      const active = option.id === selected;
      const label = option.count === undefined ? option.label : option.label + ' (' + option.count + ')';
      return <Pressable key={option.id} onPress={() => onSelect(option.id)}
        accessibilityRole="tab" accessibilityState={{ selected: active }} accessibilityLabel={label}
        style={({ pressed }) => [styles.chip, active && styles.active, pressed && styles.pressed]}>
        <AppText style={[styles.label, active && styles.activeLabel]}>{label}</AppText>
      </Pressable>;
    })}
  </View>;
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm },
  chip: { minHeight: 40, justifyContent: 'center', paddingHorizontal: theme.spacing.md, borderRadius: theme.radii.pill,
    borderWidth: 1, borderColor: theme.colors.primary, backgroundColor: theme.colors.surface },
  active: { backgroundColor: theme.colors.primary },
  pressed: { opacity: 0.65 },
  label: { color: theme.colors.primary, fontWeight: '600' },
  activeLabel: { color: theme.colors.onPrimary },
});
