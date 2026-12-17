import type { ComponentProps } from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { theme } from '../theme/theme';

export type IconName = ComponentProps<typeof Ionicons>['name'];
export type IconProps = {
  name: IconName; size?: number; color?: string; backgroundColor?: string; accessibilityLabel?: string;
};
export default function Icon({
  name, size = 40, color = theme.colors.onPrimary, backgroundColor = theme.colors.primary, accessibilityLabel,
}: IconProps) {
  const meaningful = Boolean(accessibilityLabel);
  return (
    <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2, backgroundColor }]}
      accessible={meaningful} accessibilityRole={meaningful ? 'image' : undefined}
      accessibilityLabel={accessibilityLabel}
      accessibilityElementsHidden={!meaningful} importantForAccessibility={meaningful ? 'yes' : 'no-hide-descendants'}>
      <Ionicons name={name} size={size * 0.55} color={color} accessible={false} />
    </View>
  );
}
const styles = StyleSheet.create({ circle: { alignItems: 'center', justifyContent: 'center' } });
