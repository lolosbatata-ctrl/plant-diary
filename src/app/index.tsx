import { FlatList, StyleSheet, Text, View } from 'react-native';

import PlantCard from '@/components/PlantCard';
import { needsWater } from '@/lib/plants';
import { Plant } from '@/types';

const DAY = 24 * 60 * 60 * 1000;

// Temporary demo data. We replace it with saved data in a later step.
const DEMO_PLANTS: Plant[] = [
  { id: '1', name: 'Basil', place: 'Bedroom window', everyDays: 2, lastWatered: Date.now() - 5 * DAY },
  { id: '2', name: 'Cactus', place: 'Desk', everyDays: 14, lastWatered: Date.now() - 3 * DAY },
];

export default function Index() {
  return (
    <View style={styles.screen}>
      <FlatList
        data={DEMO_PLANTS}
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