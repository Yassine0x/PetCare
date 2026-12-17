import { useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import ReanimatedSwipeable, { type SwipeableMethods } from 'react-native-gesture-handler/ReanimatedSwipeable';
import AppButton from './AppButton';
import ListItem from './ListItem';
import { getStatus } from './StatusBadge';
import type { Reminder } from '../data/types';
import { getReminderType } from '../data/options';
import { formatDate } from '../utils/dates';
import { theme } from '../theme/theme';

export type ReminderRowProps = {
  reminder: Reminder; petName: string | undefined; onOpen: () => void; onToggleDone: () => void; onDelete: () => void;
};
export default function ReminderRow({ reminder, petName, onOpen, onToggleDone, onDelete }: ReminderRowProps) {
  const swipeableRef = useRef<SwipeableMethods>(null);
  const [actionsOpen, setActionsOpen] = useState(false);
  const type = getReminderType(reminder.type);
  const overdue = getStatus(reminder).label === 'Overdue';

  function run(action: () => void) {
    swipeableRef.current?.close();
    action();
  }

  return <ReanimatedSwipeable ref={swipeableRef} overshootRight={false} rightThreshold={40} friction={2}
    onSwipeableOpen={() => setActionsOpen(true)} onSwipeableClose={() => setActionsOpen(false)}
    renderRightActions={() => (
      <View style={styles.actions} accessibilityElementsHidden={!actionsOpen}
        importantForAccessibility={actionsOpen ? 'auto' : 'no-hide-descendants'}>
        {actionsOpen ? <>
          <View style={styles.action}>
            <AppButton label={reminder.done ? 'Undo' : 'Done'} onPress={() => run(onToggleDone)} />
          </View>
          <View style={styles.action}>
            <AppButton label="Delete" variant="danger" onPress={() => run(onDelete)} />
          </View>
        </> : null}
      </View>
    )}>
    <ListItem title={reminder.title} icon={type.icon} iconColor={type.color} done={reminder.done}
      subtitle={(petName ?? 'Unknown pet') + ' · ' + formatDate(reminder.date) + ' at ' + reminder.time
        + (overdue ? ' · Overdue' : '')}
      onPress={onOpen} />
  </ReanimatedSwipeable>;
}
const styles = StyleSheet.create({
  actions: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.xs, paddingHorizontal: theme.spacing.xs,
    backgroundColor: theme.colors.background },
  action: { minWidth: 88, maxWidth: 140 },
});
