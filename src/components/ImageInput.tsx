import { useState } from 'react';
import { Alert, Image, StyleSheet, View } from 'react-native';
import AppButton from './AppButton';
import AppText from './AppText';
import Icon from './Icon';
import { pickFromLibrary, takePhoto } from '../utils/pickPhoto';
import { theme } from '../theme/theme';

export type ImageInputProps = { uri: string; onChange: (uri: string) => void; label: string };
export default function ImageInput({ uri, onChange, label }: ImageInputProps) {
  const [busy, setBusy] = useState(false);

  async function run(pick: () => Promise<string | null>) {
    setBusy(true);
    try {
      const picked = await pick();
      if (picked) onChange(picked);
    } catch (error) {
      console.warn('[PetCare] Could not get a photo:', error);
      Alert.alert('Photo not added', 'The photo could not be loaded. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return <View style={styles.container}>
    {uri ? (
      <Image source={{ uri }} style={styles.preview} resizeMode="cover" accessibilityLabel={label} />
    ) : (
      <View style={[styles.preview, styles.empty]}>
        <Icon name="camera-outline" size={64} backgroundColor={theme.colors.selected} color={theme.colors.primary} />
        <AppText variant="caption">No photo yet</AppText>
      </View>
    )}
    <AppButton label={uri ? 'Choose another photo' : 'Choose from library'} variant="secondary" disabled={busy}
      onPress={() => { void run(pickFromLibrary); }} />
    <AppButton label="Take a photo" variant="secondary" disabled={busy} onPress={() => { void run(takePhoto); }} />
    {uri ? <AppButton label="Remove photo" variant="danger" disabled={busy} onPress={() => onChange('')} /> : null}
  </View>;
}
const styles = StyleSheet.create({
  container: { gap: theme.spacing.sm },
  preview: { width: '100%', aspectRatio: 16 / 9, borderRadius: theme.radii.card,
    backgroundColor: theme.colors.imagePlaceholder, borderWidth: 1, borderColor: theme.colors.border },
  empty: { alignItems: 'center', justifyContent: 'center', gap: theme.spacing.sm },
});
