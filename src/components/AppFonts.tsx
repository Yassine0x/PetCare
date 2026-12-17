import type { PropsWithChildren } from 'react';
import { useFonts } from 'expo-font';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import { theme } from '../theme/theme';

const iconFonts = { Ionicons: require('@react-native-vector-icons/ionicons/fonts/Ionicons.ttf') };
export default function AppFonts({ children }: PropsWithChildren) {
  const [loaded, error] = useFonts(iconFonts);
  if (error) {
    return <View style={styles.status}><AppText>Icons could not be loaded. Restart the app.</AppText></View>;
  }
  if (!loaded) {
    return <View style={styles.status}><ActivityIndicator color={theme.colors.primary} /><AppText>Loading…</AppText></View>;
  }
  return <>{children}</>;
}
const styles = StyleSheet.create({
  status: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: theme.spacing.lg,
    gap: theme.spacing.md, backgroundColor: theme.colors.background },
});
