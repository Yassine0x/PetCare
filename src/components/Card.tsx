import { Image, Platform, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import AppText from './AppText';
import Icon, { type IconName } from './Icon';
import { theme } from '../theme/theme';

export type CardProps = {
  title: string; subtitle: string; image?: ImageSourcePropType; icon?: IconName; imageLabel?: string;
};
export default function Card({ title, subtitle, image, icon = 'paw', imageLabel }: CardProps) {
  return (
    <View style={styles.shadow}>
      <View style={styles.clip}>
        {image ? (
          <Image source={image} style={styles.image} resizeMode="cover" accessibilityLabel={imageLabel ?? title} />
        ) : (
          <View style={[styles.image, styles.placeholder]}><Icon name={icon} size={96} /></View>
        )}
        <View style={styles.copy}>
          <AppText variant="subtitle">{title}</AppText>
          <AppText style={styles.subtitle}>{subtitle}</AppText>
        </View>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  shadow: {
    backgroundColor: theme.colors.surface, borderRadius: theme.radii.card,
    ...Platform.select({
      ios: { shadowColor: '#000000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.18, shadowRadius: 6 },
      android: { elevation: 4 }, default: {},
    }),
  },
  clip: { overflow: 'hidden', borderRadius: theme.radii.card, borderWidth: 1, borderColor: theme.colors.border },
  image: { width: '100%', height: undefined, aspectRatio: 16 / 9, backgroundColor: theme.colors.imagePlaceholder },
  placeholder: { alignItems: 'center', justifyContent: 'center' },
  copy: { padding: theme.spacing.md, gap: theme.spacing.xs },
  subtitle: { color: theme.colors.primary, fontWeight: '600' },
});
