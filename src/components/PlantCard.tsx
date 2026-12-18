import { Image, StyleSheet, Text, View } from 'react-native';

type Props = {
  name: string;
  place: string;
  thirsty: boolean;
  photoUri?: string;
};

export default function PlantCard({ name, place, thirsty, photoUri }: Props) {
  return (
    <View style={styles.card}>
      {photoUri && <Image source={{ uri: photoUri }} style={styles.photo} />}
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.place}>📍 {place}</Text>
      {thirsty && <Text style={styles.water}>💧 Needs water</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  photo: { width: '100%', height: 140, borderRadius: 8, marginBottom: 10 },
  name: { fontSize: 18, fontWeight: '600' },
  place: { marginTop: 4, color: '#6b7280' },
  water: { marginTop: 8, color: '#2563eb', fontWeight: '600' },
});