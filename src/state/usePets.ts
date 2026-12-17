import { useState } from 'react';
import type { Pet, PetFormValues } from '../data/types';
import { samplePets } from '../data/sampleData';
import { createId } from '../utils/ids';

export function usePets() {
  const [pets, setPets] = useState<Pet[]>(() => [...samplePets]);

  function getPet(id: string) {
    return pets.find(pet => pet.id === id);
  }
  function createPet(values: PetFormValues): Pet {
    const { photoUri, ...details } = values;
    const pet: Pet = { ...details, id: createId('pet'), photo: photoUri ? { uri: photoUri } : undefined };
    setPets(current => [...current, pet]);
    return pet;
  }
  return { pets, getPet, createPet };
}
