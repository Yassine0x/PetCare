import { Alert, Linking } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

const pickerOptions: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'], allowsEditing: true, aspect: [16, 9], quality: 0.7,
};

function firstUri(result: ImagePicker.ImagePickerResult): string | null {
  return result.canceled ? null : result.assets[0]?.uri ?? null;
}

export async function pickFromLibrary(): Promise<string | null> {
  return firstUri(await ImagePicker.launchImageLibraryAsync(pickerOptions));
}

export async function takePhoto(): Promise<string | null> {
  const permission = await ImagePicker.requestCameraPermissionsAsync();
  if (!permission.granted) {
    Alert.alert('Camera not allowed', 'Allow camera access in your phone settings to take a photo of your pet.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Open settings', onPress: () => { void Linking.openSettings(); } },
    ]);
    return null;
  }
  return firstUri(await ImagePicker.launchCameraAsync(pickerOptions));
}
