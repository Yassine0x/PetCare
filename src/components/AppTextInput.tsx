import { StyleSheet, TextInput, View, type TextInputProps } from 'react-native';
import Icon, { type IconName } from './Icon';
import { theme } from '../theme/theme';
import { typography } from '../theme/typography';

export type AppTextInputProps = TextInputProps & { icon?: IconName };
export default function AppTextInput({ icon, style, multiline, ...props }: AppTextInputProps) {
  return <View style={[styles.container, multiline && styles.multiline]}>
    {icon ? <Icon name={icon} size={32} /> : null}
    <TextInput placeholderTextColor={theme.colors.muted} {...props} multiline={multiline}
      style={[styles.input, multiline && styles.multilineInput, style]} />
  </View>;
}
const styles = StyleSheet.create({
  container: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm, borderWidth: 1,
    borderColor: theme.colors.border, borderRadius: theme.radii.small, backgroundColor: theme.colors.surface },
  input: { ...typography.body, flex: 1, minWidth: 0, color: theme.colors.text, padding: 0 },
  multiline: { alignItems: 'flex-start' }, multilineInput: { minHeight: 112, textAlignVertical: 'top' },
});
