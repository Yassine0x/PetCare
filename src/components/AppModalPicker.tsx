import { useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import AppText from './AppText';
import ListItem from './ListItem';
import ListItemSeparator from './ListItemSeparator';
import type { IconName } from './Icon';
import { theme } from '../theme/theme';

export type PickerOption = { id: string; label: string; icon?: IconName; color?: string };
export type AppModalPickerProps<Option extends PickerOption> = {
  label: string; placeholder: string; options: readonly Option[];
  value: Option | null; onChange: (item: Option) => void; onClose?: () => void;
};
export default function AppModalPicker<Option extends PickerOption>({
  label, placeholder, options, value, onChange, onClose,
}: AppModalPickerProps<Option>) {
  const [visible, setVisible] = useState(false);
  function close() {
    setVisible(false);
    onClose?.();
  }
  function choose(item: Option) {
    onChange(item);
    close();
  }
  return <>
    <Pressable onPress={() => setVisible(true)} accessibilityRole="button"
      accessibilityLabel={label + ': ' + (value?.label ?? placeholder)} accessibilityHint="Opens the list of choices"
      style={({ pressed }) => [styles.trigger, pressed && styles.pressed]}>
      {value?.icon ? <Ionicons name={value.icon} size={22} color={value.color ?? theme.colors.primary} accessible={false} /> : null}
      <AppText style={[styles.value, !value && styles.placeholder]}>{value?.label ?? placeholder}</AppText>
      <Ionicons name="chevron-down" size={20} color={theme.colors.muted} accessible={false} />
    </Pressable>
    <Modal visible={visible} animationType="slide" onRequestClose={close}>
      <SafeAreaView style={styles.modal} accessibilityViewIsModal>
        <View style={styles.modalHeader}>
          <AppText variant="subtitle" accessibilityRole="header" style={styles.modalTitle}>{label}</AppText>
          <Pressable onPress={close} accessibilityRole="button" accessibilityLabel="Cancel" hitSlop={8}
            style={({ pressed }) => [styles.close, pressed && styles.pressed]}>
            <Ionicons name="close" size={28} color={theme.colors.text} accessible={false} />
          </Pressable>
        </View>
        <FlatList<Option> data={options} keyExtractor={item => item.id} extraData={value?.id}
          ItemSeparatorComponent={ListItemSeparator}
          renderItem={({ item }) => <ListItem title={item.label} icon={item.icon} iconColor={item.color}
            selected={item.id === value?.id} onPress={() => choose(item)} />} />
      </SafeAreaView>
    </Modal>
  </>;
}
const styles = StyleSheet.create({
  trigger: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm, borderWidth: 1,
    borderColor: theme.colors.border, borderRadius: theme.radii.small, backgroundColor: theme.colors.surface },
  pressed: { opacity: 0.65 },
  value: { flex: 1 }, placeholder: { color: theme.colors.muted },
  modal: { flex: 1, backgroundColor: theme.colors.background, padding: theme.spacing.md, gap: theme.spacing.md },
  modalHeader: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md },
  modalTitle: { flex: 1 },
  close: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
});
