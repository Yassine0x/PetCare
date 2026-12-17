import { Linking, Platform, ScrollView, StyleSheet, View } from 'react-native';
import Screen from '../components/Screen';
import AppHeader from '../components/AppHeader';
import AppText from '../components/AppText';
import AppButton from '../components/AppButton';
import Icon from '../components/Icon';
import DetailRow from '../components/DetailRow';
import EmptyState from '../components/EmptyState';
import StatusBadge from '../components/StatusBadge';
import Notice from '../components/Notice';
import type { Pet, Reminder } from '../data/types';
import { getReminderType, getRepeatLabel } from '../data/options';
import { formatDate } from '../utils/dates';
import { confirmDelete } from '../utils/confirm';
import { describeNotification, type NotificationStatus } from '../notifications/notifications';
import { theme } from '../theme/theme';

export type ReminderDetailScreenProps = {
  reminder: Reminder | undefined; pets: readonly Pet[]; onBack: () => void; onEdit: (reminderId: string) => void;
  onDelete: (reminderId: string) => void; onToggleDone: (reminderId: string) => void;
  onOpenPet: (petId: string) => void; notice: string | null;
  notificationStatus: NotificationStatus; onTestNotification: (reminder: Reminder) => void;
};
export default function ReminderDetailScreen({
  reminder, pets, onBack, onEdit, onDelete, onToggleDone, onOpenPet, notice, notificationStatus, onTestNotification,
}: ReminderDetailScreenProps) {
  if (!reminder) {
    return <Screen>
      <AppHeader title="Reminder" onBack={onBack} />
      <EmptyState icon="search-outline" title="Reminder not found" message="It may have been deleted."
        actionLabel="Back to reminders" onAction={onBack} />
    </Screen>;
  }
  const type = getReminderType(reminder.type);
  const pet = pets.find(item => item.id === reminder.petId);
  return <Screen>
    <AppHeader title="Reminder" onBack={onBack} />
    <ScrollView contentContainerStyle={styles.content}>
      <Notice message={notice} />
      <View style={styles.card}>
        <View style={styles.heading}>
          <Icon name={type.icon} size={56} backgroundColor={type.color} accessibilityLabel={type.label} />
          <View style={styles.headingCopy}>
            <AppText variant="subtitle" accessibilityRole="header">{reminder.title}</AppText>
            <StatusBadge reminder={reminder} />
          </View>
        </View>
        <DetailRow icon="paw-outline" label="Pet" value={pet ? pet.name + ' (' + pet.breed + ')' : 'Unknown pet'} />
        <DetailRow icon="pricetag-outline" label="Type" value={type.label} />
        <DetailRow icon="calendar-outline" label="Date" value={formatDate(reminder.date)} />
        <DetailRow icon="time-outline" label="Time" value={reminder.time} />
        <DetailRow icon="repeat-outline" label="Repeat" value={getRepeatLabel(reminder.repeat)} />
        <DetailRow icon="notifications-outline" label="Notification" value={describeNotification(reminder, notificationStatus)} />
        <DetailRow icon="document-text-outline" label="Notes" value={reminder.notes.trim() || 'No notes'} />
      </View>
      <AppButton label={reminder.done ? 'Mark as not done' : 'Mark as done'} onPress={() => onToggleDone(reminder.id)} />
      <AppButton label="Edit reminder" variant="secondary" onPress={() => onEdit(reminder.id)} />
      {pet ? <AppButton label={'View ' + pet.name + "'s profile"} variant="secondary" onPress={() => onOpenPet(pet.id)} /> : null}
      {notificationStatus === 'granted' ? (
        <AppButton label="Send a test notification (5 s)" variant="secondary" onPress={() => onTestNotification(reminder)} />
      ) : notificationStatus === 'denied' ? (
        <AppButton label="Open notification settings" variant="secondary" onPress={() => { void Linking.openSettings(); }} />
      ) : null}
      <AppButton label="Delete reminder" variant="danger" onPress={() => confirmDelete(reminder.title, () => onDelete(reminder.id))} />
    </ScrollView>
  </Screen>;
}
const styles = StyleSheet.create({
  content: { gap: theme.spacing.md, paddingBottom: theme.spacing.lg },
  card: {
    padding: theme.spacing.md, gap: theme.spacing.xs, borderRadius: theme.radii.card,
    backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.border,
    ...Platform.select({
      ios: { shadowColor: '#000000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.12, shadowRadius: 4 },
      android: { elevation: 2 }, default: {},
    }),
  },
  heading: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md, marginBottom: theme.spacing.sm },
  headingCopy: { flex: 1, gap: theme.spacing.xs },
});
