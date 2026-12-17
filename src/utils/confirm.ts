import { Alert } from 'react-native';

export function confirmDelete(title: string, onConfirm: () => void) {
  Alert.alert('Delete reminder?', '"' + title + '" will be removed. This cannot be undone.', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Delete', style: 'destructive', onPress: onConfirm },
  ]);
}
