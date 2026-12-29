import { Link, router, Stack, useLocalSearchParams } from 'expo-router';
import { Alert, Image, Pressable, Share, StyleSheet, Text, View } from 'react-native';

import { usePlants } from '@/context/PlantsContext';
import { needsWater } from '@/lib/plants';

export default function PlantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { plants, waterPlant, removePlant } = usePlants();
  const plant = plants.find((candidate) => candidate.id === id);

  if (!plant) {
    return (
      <View style={styles.screen}>
        <Text style={styles.name}>This plant does not exist (anymore).</Text>
        <Link href="/" style={styles.link}>
          Back to my plants
        </Link>
      </View>
    );
  }

  const confirmRemove = () => {
    Alert.alert('Remove this plant?', plant.name, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => {
          removePlant(plant.id);
          router.back();
        },
      },
    ]);
  };

  const sharePlant = () => {
    Share.share({ message: `My plant ${plant.name} lives at: ${plant.place}. I water it every ${plant.everyDays} days.` });
  };

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: plant.name }} />

      {plant.photoUri && <Image source={{ uri: plant.photoUri }} style={styles.photo} />}
      <Text style={styles.name}>{plant.name}</Text>
      <Text style={styles.detail}>📍 {plant.place}</Text>
      <Text style={styles.detail}>💧 Water every {plant.everyDays} days</Text>
      <Text style={styles.detail}>Last watered: {new Date(plant.lastWatered).toLocaleDateString()}</Text>
      {needsWater(plant) && <Text style={styles.water}>This plant needs water!</Text>}

      <Pressable style={styles.button} onPress={() => waterPlant(plant.id)}>
        <Text style={styles.buttonText}>Watered today</Text>
      </Pressable>

      <Pressable onPress={sharePlant}>
        <Text style={styles.link}>Share this plant</Text>
      </Pressable>

      <Pressable onPress={confirmRemove} style={styles.danger}>
        <Text style={styles.dangerText}>Remove this plant</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 10 },
  photo: { width: '100%', height: 240, borderRadius: 12 },
  name: { fontSize: 24, fontWeight: '700' },
  detail: { fontSize: 16, color: '#6b7280' },
  water: { fontSize: 16, color: '#2563eb', fontWeight: '600' },
  button: { backgroundColor: '#16a34a', borderRadius: 8, padding: 14, alignItems: 'center', marginTop: 8 },
  buttonText: { color: '#ffffff', fontWeight: '600', fontSize: 16 },
  link: { color: '#2563eb', fontSize: 16 },
  danger: { marginTop: 16, padding: 14, borderRadius: 8, borderWidth: 1, borderColor: '#dc2626', alignItems: 'center' },
  dangerText: { color: '#dc2626', fontWeight: '600' },
});
