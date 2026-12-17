import { useEffect, useRef, useState } from 'react';
import { BackHandler, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import AppFonts from './src/components/AppFonts';
import RemindersScreen from './src/screens/RemindersScreen';
import ReminderDetailScreen from './src/screens/ReminderDetailScreen';
import ReminderFormScreen from './src/screens/ReminderFormScreen';
import PetProfileScreen from './src/screens/PetProfileScreen';
import PetFormScreen from './src/screens/PetFormScreen';
import { useRouteStack } from './src/navigation/useRouteStack';
import type { Route } from './src/navigation/routes';
import { useReminders } from './src/state/useReminders';
import { filterReminders, type ReminderFilter } from './src/state/reminderFilters';
import { usePets } from './src/state/usePets';
import { useReminderNotifications } from './src/notifications/useReminderNotifications';
import { listenForNotificationTaps, sendTestNotification } from './src/notifications/notifications';

export default function App() {
  const stack = useRouteStack({ name: 'list' });
  const { route, canGoBack } = stack;
  const { pets, getPet, createPet } = usePets();
  const { reminders, getReminder, createReminder, updateReminder, deleteReminder, toggleDone } = useReminders();
  const [filter, setFilter] = useState<ReminderFilter>('today');
  const [notice, setNotice] = useState<string | null>(null);

  const notificationStatus = useReminderNotifications(reminders, pets);

  function navigate(next: Route) { setNotice(null); stack.navigate(next); }

  const openFromNotification = useRef((reminderId: string) => {});
  openFromNotification.current = reminderId => navigate({ name: 'detail', reminderId });
  useEffect(() => listenForNotificationTaps(reminderId => openFromNotification.current(reminderId)), []);
  function goBack() { setNotice(null); stack.goBack(); }

  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (!canGoBack) return false;
      setNotice(null);
      stack.goBack();
      return true;
    });
    return () => subscription.remove();
  }, [canGoBack, stack]);

  function handleDelete(reminderId: string) {
    deleteReminder(reminderId);
    setNotice('Reminder deleted.');
    if (route.name === 'detail') stack.goBack();
  }
  function handleToggleFromList(reminderId: string) {
    const reminder = getReminder(reminderId);
    toggleDone(reminderId);
    setNotice(reminder?.done ? 'Marked as not done.' : 'Marked as done.');
  }

  function renderScreen() {
    switch (route.name) {
      case 'list':
        return <RemindersScreen reminders={reminders} pets={pets} filter={filter} onChangeFilter={setFilter} notice={notice}
          notificationStatus={notificationStatus}
          onOpen={reminderId => navigate({ name: 'detail', reminderId })}
          onCreate={() => navigate({ name: 'form' })}
          onToggleDone={handleToggleFromList}
          onOpenPet={petId => navigate({ name: 'pet', petId })}
          onAddPet={() => navigate({ name: 'petForm' })}
          onDelete={handleDelete} />;
      case 'detail':
        return <ReminderDetailScreen reminder={getReminder(route.reminderId)} pets={pets} onBack={goBack} notice={notice}
          notificationStatus={notificationStatus}
          onTestNotification={reminder => {
            void sendTestNotification(reminder, getPet(reminder.petId)?.name).then(() => setNotice('Test notification in 5 seconds.'));
          }}
          onEdit={reminderId => navigate({ name: 'form', reminderId })}
          onToggleDone={toggleDone}
          onOpenPet={petId => navigate({ name: 'pet', petId })}
          onDelete={handleDelete} />;
      case 'form': {
        const { reminderId, preset } = route;
        return <ReminderFormScreen mode={reminderId ? 'edit' : 'create'} pets={pets} onBack={goBack} preset={preset}
          reminder={reminderId ? getReminder(reminderId) : undefined}
          onSubmit={values => {
            if (reminderId) {
              updateReminder(reminderId, values);
              setNotice('Changes saved.');
              stack.goBack();
            } else {
              const created = createReminder(values);
              if (filterReminders([created], filter).length === 0) setFilter('all');
              setNotice('Reminder added.');
              stack.replace({ name: 'detail', reminderId: created.id });
            }
          }} />;
      }
      case 'pet':
        return <PetProfileScreen pet={getPet(route.petId)} reminders={reminders} onBack={goBack} notice={notice}
          onOpenReminder={reminderId => navigate({ name: 'detail', reminderId })}
          onAddVaccine={petId => navigate({ name: 'form', preset: { petId, type: 'vaccine' } })} />;
      case 'petForm':
        return <PetFormScreen onBack={goBack} onSubmit={values => {
          const created = createPet(values);
          setNotice(created.name + ' was added.');
          stack.replace({ name: 'pet', petId: created.id });
        }} />;
    }
  }

  return <GestureHandlerRootView style={styles.root}>
    <SafeAreaProvider>
      <AppFonts>
        <StatusBar style="dark" />
        {renderScreen()}
      </AppFonts>
    </SafeAreaProvider>
  </GestureHandlerRootView>;
}
const styles = StyleSheet.create({ root: { flex: 1 } });
