import { FlatList, StyleSheet, View } from 'react-native';
import Screen from '../components/Screen';
import AppHeader from '../components/AppHeader';
import AppText from '../components/AppText';
import AppButton from '../components/AppButton';
import Card from '../components/Card';
import DetailRow from '../components/DetailRow';
import EmptyState from '../components/EmptyState';
import Notice from '../components/Notice';
import ListItem from '../components/ListItem';
import ListItemSeparator from '../components/ListItemSeparator';
import type { Pet, Reminder } from '../data/types';
import { getSpecies } from '../data/options';
import { getVaccinations } from '../state/vaccinations';
import { isOverdue } from '../state/reminderFilters';
import { formatAge } from '../utils/age';
import { formatDate, todayISO } from '../utils/dates';
import { theme } from '../theme/theme';

export type PetProfileScreenProps = {
  pet: Pet | undefined; reminders: Reminder[]; onBack: () => void; notice: string | null;
  onOpenReminder: (reminderId: string) => void; onAddVaccine: (petId: string) => void;
};
type BookletEntry = { reminder: Reminder; section: 'planned' | 'given' };

function vaccineSubtitle(reminder: Reminder) {
  if (reminder.done) return 'Given · ' + formatDate(reminder.date);
  if (isOverdue(reminder)) return 'Overdue · was due ' + formatDate(reminder.date);
  return 'Due · ' + formatDate(reminder.date) + ' at ' + reminder.time;
}

export default function PetProfileScreen({
  pet, reminders, onBack, notice, onOpenReminder, onAddVaccine,
}: PetProfileScreenProps) {
  if (!pet) {
    return <Screen>
      <AppHeader title="Pet" onBack={onBack} />
      <EmptyState icon="search-outline" title="Pet not found" message="This pet is not in the app." actionLabel="Back" onAction={onBack} />
    </Screen>;
  }
  const species = getSpecies(pet.species);
  const { given, planned, next, overdueCount } = getVaccinations(reminders, pet.id);
  const today = todayISO();
  const todayCount = reminders.filter(item => item.petId === pet.id && item.date === today && !item.done).length;
  const booklet: BookletEntry[] = [
    ...planned.map(reminder => ({ reminder, section: 'planned' as const })),
    ...given.map(reminder => ({ reminder, section: 'given' as const })),
  ];

  const header = <View style={styles.header}>
    <Notice message={notice} />
    <Card title={pet.name} subtitle={species.label + ' · ' + pet.breed} image={pet.photo} icon={species.icon}
      imageLabel={'Photo of ' + pet.name} />
    <View style={styles.panel}>
      <DetailRow icon="gift-outline" label="Age" value={formatAge(pet.birthDate) + ' (born ' + formatDate(pet.birthDate) + ')'} />
      <DetailRow icon="today-outline" label="Tasks left today" value={todayCount === 0 ? 'None' : String(todayCount)} />
      <DetailRow icon="shield-checkmark-outline" label="Next vaccine"
        value={next ? next.title + ' · ' + formatDate(next.date) : 'None planned'} />
    </View>
    {overdueCount > 0 ? (
      <AppText style={styles.overdue} accessibilityLiveRegion="polite">
        {overdueCount === 1 ? '1 vaccine is overdue.' : overdueCount + ' vaccines are overdue.'}
      </AppText>
    ) : null}
    <AppText variant="subtitle" accessibilityRole="header">Vaccination booklet</AppText>
  </View>;

  return <Screen>
    <AppHeader title={pet.name} onBack={onBack} />
    <FlatList<BookletEntry>
      data={booklet}
      keyExtractor={item => item.reminder.id}
      extraData={reminders}
      ListHeaderComponent={header}
      ItemSeparatorComponent={ListItemSeparator}
      renderItem={({ item }) => <ListItem title={item.reminder.title} subtitle={vaccineSubtitle(item.reminder)}
        icon={item.section === 'given' ? 'shield-checkmark' : 'shield-outline'}
        iconColor={item.section === 'given' ? theme.colors.success
          : isOverdue(item.reminder) ? theme.colors.danger : theme.colors.primary}
        onPress={() => onOpenReminder(item.reminder.id)} />}
      ListEmptyComponent={<EmptyState icon="shield-outline" title="No vaccines yet"
        message={'Record ' + pet.name + "'s first vaccine to start the booklet."} />}
      contentContainerStyle={styles.content}
    />
    <AppButton label={'Add a vaccine for ' + pet.name} onPress={() => onAddVaccine(pet.id)} />
  </Screen>;
}
const styles = StyleSheet.create({
  content: { paddingBottom: theme.spacing.md },
  header: { gap: theme.spacing.md, paddingBottom: theme.spacing.sm },
  panel: { paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.xs, borderRadius: theme.radii.card,
    backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.border },
  overdue: { color: theme.colors.danger, fontWeight: '600' },
});
