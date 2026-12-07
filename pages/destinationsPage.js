import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import { useCollection } from 'react-firebase-hooks/firestore';
import { collection } from 'firebase/firestore';
import { database } from '../firebase';

export default function DestinationPage({ onBack }) {
  const [snapshot, loading, error] = useCollection(collection(database, 'Locations'));

  const destinations = snapshot?.docs.map(doc => ({ id: doc.id, ...doc.data() })) ?? [];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>List of destinations</Text>

      {loading && <Text>Loading...</Text>}
      {error && <Text>Error: {error.message}</Text>}

      <FlatList
        data={destinations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text>{item.address ?? `${item.latitude}, ${item.longitude}`}</Text>
          </View>
        )}
      />

      <Button title='Return to map' onPress={onBack} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 80,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 20,
    marginBottom: 16,
  },
  item: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
});