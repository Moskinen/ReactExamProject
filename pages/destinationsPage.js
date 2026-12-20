import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import { useCollection } from 'react-firebase-hooks/firestore';
import { collection } from 'firebase/firestore';
import { database } from '../firebase';

export default function DestinationPage({ onBack }) {
  const [snapshot, loading, error] = useCollection(collection(database, 'Routes'));

  const destinations = snapshot?.docs.map(doc => ({ id: doc.id, ...doc.data() })) ?? [];

  const formatDate = (value) => {
    if (!value) return '';
    if (typeof value.toDate === 'function') return value.toDate().toLocaleString();
    return new Date(value).toLocaleString();
  };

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
            <Text style={styles.name}>{item.name}</Text>
            <Text>{formatDate(item.createdAt)}</Text>
          </View>
        )}
      />
      <View style={styles.returnButton}>
        <Button title='Return to map' onPress={onBack} />
      </View>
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
  returnButton: {
    position: 'absolute',
    bottom: 50,
    left: 20,
  }
});