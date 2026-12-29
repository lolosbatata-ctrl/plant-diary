import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { usePlants } from '@/context/PlantsContext';

export default function AddScreen() {
  const { addPlant } = usePlants();
  const [name, setName] = useState('');
  const [place, setPlace] = useState('');
  const [days, setDays] = useState('7');
  const [photoUri, setPhotoUri] = useState<string | undefined>();
  const [error, setError] = useState('');

  async function takePhoto() {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      setError('Camera access was refused. You can still choose a photo from the gallery.');
      return;
    }
    setError('');
    const result = await ImagePicker.launchCameraAsync({ allowsEditing: true, quality: 0.5 });
    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
    }
  }

  async function pickPhoto() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.5,
    });
    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
    }
  }

  function save() {
    const everyDays = Number(days);
    if (name.trim() === '') {
      setError('Please give your plant a name.');
      return;
    }
    if (place.trim() === '') {
      setError('Please say where the plant is.');
      return;
    }
    if (!Number.isInteger(everyDays) || everyDays < 1) {
      setError('Watering frequency must be a whole number of days (1 or more).');
      return;
    }
    addPlant({ name: name.trim(), place: place.trim(), everyDays, photoUri });
    router.back();
  }

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <TextInput style={styles.input} placeholder="Name (for example Basil)" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Place (for example Bedroom window)" value={place} onChangeText={setPlace} />
      <Text style={styles.label}>Water every (days)</Text>
      <TextInput style={styles.input} keyboardType="number-pad" value={days} onChangeText={setDays} />

      {photoUri && <Image source={{ uri: photoUri }} style={styles.photo} />}

      <View style={styles.row}>
        <Pressable style={styles.secondary} onPress={takePhoto}>
          <Text>📷 Take photo</Text>
        </Pressable>
        <Pressable style={styles.secondary} onPress={pickPhoto}>
          <Text>🖼️ Choose photo</Text>
        </Pressable>
      </View>

      {error !== '' && <Text style={styles.error}>{error}</Text>}

      <Pressable style={styles.button} onPress={save}>
        <Text style={styles.buttonText}>Save</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 16, gap: 10 },
  input: { backgroundColor: '#ffffff', borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, padding: 12, fontSize: 16 },
  label: { color: '#6b7280' },
  photo: { width: '100%', height: 220, borderRadius: 12 },
  row: { flexDirection: 'row', gap: 10 },
  secondary: { flex: 1, alignItems: 'center', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#d1d5db', backgroundColor: '#ffffff' },
  error: { color: '#b91c1c' },
  button: { backgroundColor: '#16a34a', borderRadius: 8, padding: 14, alignItems: 'center', marginTop: 8 },
  buttonText: { color: '#ffffff', fontWeight: '600', fontSize: 16 },
});