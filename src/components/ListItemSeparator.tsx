import { StyleSheet, View } from 'react-native';
import { theme } from '../theme/theme';
export default function ListItemSeparator() {
  return <View style={styles.separator} />;
}
const styles = StyleSheet.create({
  separator: { height: StyleSheet.hairlineWidth, backgroundColor: theme.colors.border },
});
