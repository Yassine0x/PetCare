import { FlatList, StyleSheet, View } from 'react-native';
import Screen from '../components/Screen';
import AppHeader from '../components/AppHeader';
import AppText from '../components/AppText';
import AppButton from '../components/AppButton';
import ReminderRow from '../components/ReminderRow';
import Notice from '../components/Notice';
import PetAvatarRow from '../components/PetAvatarRow';
import type { NotificationStatus } from '../notifications/notifications';
import ListItemSeparator from '../components/ListItemSeparator';
import FilterChips from '../components/FilterChips';
import EmptyState from '../components/EmptyState';
import type { Pet, Reminder } from '../data/types';
import { filterReminders, isOverdue, reminderFilters, type ReminderFilter } from '../state/reminderFilters';
import { confirmDelete } from '../utils/confirm';
import { theme } from '../theme/theme';

export type RemindersScreenProps = {
  reminders: Reminder[]; pets: readonly Pet[]; onAddPet: () => void; filter: ReminderFilter; onChangeFilter: (filter: ReminderFilter) => void;
  onOpen: (reminderId: string) => void; onCreate: () => void;
  onToggleDone: (reminderId: string) => void; onDelete: (reminderId: string) => void; notice: string | null;
  onOpenPet: (petId: string) => void; notificationStatus: NotificationStatus;
};
const emptyMessages: Record<ReminderFilter, { title: string; message: string }> = {
  today: { title: 'Nothing to do today', message: 'No care tasks are planned for today and nothing is overdue.' },
  all: { title: 'No reminders yet', message: 'Add a first reminder for a walk, a meal, a treatment or a vet visit.' },
  vaccines: { title: 'No vaccines recorded', message: 'Add a reminder with the type "Vaccine" to start the vaccination booklet.' },
};

export default function RemindersScreen({
  reminders, pets, onAddPet, filter, onChangeFilter, onOpen, onCreate, onToggleDone, onDelete, notice, onOpenPet, notificationStatus,
}: RemindersScreenProps) {
  const visible = filterReminders(reminders, filter);
  const options = reminderFilters.map(option => ({ ...option, count: filterReminders(reminders, option.id).length }));
  const overdueCount = reminders.filter(isOverdue).length;
  const empty = emptyMessages[filter];

  function renderItem({ item }: { item: Reminder }) {
    return <ReminderRow reminder={item} petName={pets.find(pet => pet.id === item.petId)?.name} onOpen={() => onOpen(item.id)} onToggleDone={() => onToggleDone(item.id)}
      onDelete={() => confirmDelete(item.title, () => onDelete(item.id))} />;
  }

  const header = <View style={styles.header}>
    <Notice message={notice} />
    <PetAvatarRow pets={pets} onOpenPet={onOpenPet} onAddPet={onAddPet} />
    {notificationStatus === 'denied' ? (
      <AppText variant="caption">
        Notifications are off. Turn them on in your phone settings (for Expo Go while testing) to get reminders.
      </AppText>
    ) : notificationStatus === 'error' ? (
      <AppText variant="caption">Notifications are unavailable right now. Your reminders still appear here.</AppText>
    ) : null}
    <FilterChips options={options} selected={filter} onSelect={onChangeFilter} />
    {overdueCount > 0 ? (
      <AppText style={styles.overdue} accessibilityLiveRegion="polite">
        {overdueCount === 1 ? '1 reminder is overdue.' : overdueCount + ' reminders are overdue.'}
      </AppText>
    ) : null}
  </View>;

  return <Screen>
    <AppHeader title="Care reminders" />
    <FlatList<Reminder>
      data={visible}
      keyExtractor={item => item.id}
      extraData={reminders}
      renderItem={renderItem}
      ListHeaderComponent={header}
      ItemSeparatorComponent={ListItemSeparator}
      ListEmptyComponent={<EmptyState icon={filter === 'vaccines' ? 'shield-checkmark-outline' : 'paw'}
        title={empty.title} message={empty.message} actionLabel="Add a reminder" onAction={onCreate} />}
      ListFooterComponent={visible.length > 0
        ? <AppText variant="caption" style={styles.tip}>Tip: swipe a reminder left to mark it done or delete it.</AppText>
        : undefined}
      style={styles.list}
      contentContainerStyle={styles.listContent}
    />
    <AppButton label="New reminder" onPress={onCreate} />
  </Screen>;
}
const styles = StyleSheet.create({
  list: { flex: 1 },
  listContent: { flexGrow: 1 },
  header: { gap: theme.spacing.md, paddingBottom: theme.spacing.md },
  tip: { paddingTop: theme.spacing.sm },
  overdue: { color: theme.colors.danger, fontWeight: '600' },
});
