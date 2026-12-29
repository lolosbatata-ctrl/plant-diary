import { Link } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import PlantCard from '@/components/PlantCard';
import { usePlants } from '@/context/PlantsContext';
import { needsWater } from '@/lib/plants';

export default function Index() {
  const { plants, loaded } = usePlants();

  if (!loaded) {
    return (
      <View style={styles.screen}>
        <Text>Loading…</Text>
      </View>
    );
  }

  const sorted = [...plants].sort((a, b) => Number(needsWater(b)) - Number(needsWater(a)));

  return (
    <View style={styles.screen}>
      <Link href="/add" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>+ Add a plant</Text>
        </Pressable>
      </Link>

      <FlatList
        data={sorted}
        keyExtractor={(plant) => plant.id}
        renderItem={({ item }) => (
          <Link href={{ pathname: '/plant/[id]', params: { id: item.id } }} asChild>
            <Pressable>
              <PlantCard name={item.name} place={item.place} thirsty={needsWater(item)} photoUri={item.photoUri} />
            </Pressable>
          </Link>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={<Text style={styles.empty}>No plants yet. Add your first one!</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, backgroundColor: '#f3f4f6' },
  button: { backgroundColor: '#16a34a', borderRadius: 8, padding: 14, alignItems: 'center', marginBottom: 16 },
  buttonText: { color: '#ffffff', fontWeight: '600', fontSize: 16 },
  separator: { height: 10 },
  empty: { textAlign: 'center', color: '#6b7280', marginTop: 40 },
});
