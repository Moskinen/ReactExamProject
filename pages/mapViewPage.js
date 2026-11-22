import { Button, StyleSheet, Text, View } from 'react-native';
import MapView from 'react-native-maps';

export default function MapViewing({ onBack }) {
  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}>

        <View>
          <Button
            title='Start'
            onPress={onBack} />
        </View>

      </MapView>
    </View>
  );
}


const styles = StyleSheet.create({
  map: {
    width: '100%',
    height: '100%'
  },
})