import { FlatList, StyleSheet, Text, View } from 'react-native';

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

  return (
    <View style={styles.screen}>
      <FlatList
        data={plants}
        keyExtractor={(plant) => plant.id}
        renderItem={({ item }) => (
          <PlantCard name={item.name} place={item.place} thirsty={needsWater(item)} photoUri={item.photoUri} />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={<Text style={styles.empty}>No plants yet. Add your first one!</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, backgroundColor: '#f3f4f6' },
  separator: { height: 10 },
  empty: { textAlign: 'center', color: '#6b7280', marginTop: 40 },
});