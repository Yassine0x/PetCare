import { Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import AppText from './AppText';
import Icon from './Icon';
import type { Pet } from '../data/types';
import { getSpecies } from '../data/options';
import { theme } from '../theme/theme';

export type PetAvatarRowProps = { pets: readonly Pet[]; onOpenPet: (petId: string) => void; onAddPet: () => void };
export default function PetAvatarRow({ pets, onOpenPet, onAddPet }: PetAvatarRowProps) {
  return <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
    {pets.map(pet => (
      <Pressable key={pet.id} onPress={() => onOpenPet(pet.id)} accessibilityRole="button"
        accessibilityLabel={'Open ' + pet.name + "'s profile"}
        style={({ pressed }) => [styles.pet, pressed && styles.pressed]}>
        {pet.photo
          ? <Image source={pet.photo} style={styles.photo} resizeMode="cover" accessible={false} />
          : <Icon name={getSpecies(pet.species).icon} size={44} />}
        <View><AppText style={styles.name} numberOfLines={1}>{pet.name}</AppText></View>
      </Pressable>
    ))}
    <Pressable onPress={onAddPet} accessibilityRole="button" accessibilityLabel="Add a pet"
      style={({ pressed }) => [styles.pet, styles.add, pressed && styles.pressed]}>
      <View style={styles.addIcon}><Ionicons name="add" size={28} color={theme.colors.primary} accessible={false} /></View>
      <View><AppText style={[styles.name, styles.addLabel]} numberOfLines={1}>Add pet</AppText></View>
    </Pressable>
  </ScrollView>;
}
const styles = StyleSheet.create({
  row: { gap: theme.spacing.sm },
  pet: { minWidth: 72, minHeight: 48, alignItems: 'center', gap: theme.spacing.xs, padding: theme.spacing.sm,
    borderRadius: theme.radii.small, backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.border },
  pressed: { opacity: 0.65 },
  name: { fontWeight: '600' },
  photo: { width: 44, height: 44, borderRadius: 22, backgroundColor: theme.colors.imagePlaceholder },
  add: { borderStyle: 'dashed', borderColor: theme.colors.primary },
  addIcon: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center',
    backgroundColor: theme.colors.selected },
  addLabel: { color: theme.colors.primary },
});
