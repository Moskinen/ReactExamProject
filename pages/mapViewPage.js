import { Button, StyleSheet, Text, View } from 'react-native'
import { useState } from 'react'
import MapView, {Marker} from 'react-native-maps'
import longPress from '../components/waypoint'
import SearchBar from '../components/search'

export default function MapViewing({ onBack, onShowDestinations }) {
  const [markers, setMarkers] = useState([]);

  return (
    <View style={styles.container}>
      <View>
        <SearchBar/>
      </View>

      <MapView
        style={styles.map}
        onLongPress={(e) => longPress(e, setMarkers)}
      >
        {markers.map((marker, index) => (
          <Marker key={index} coordinate={marker} />
        ))}
      </MapView>
        
      <View style={styles.backButton}>
        <Button title='Back' onPress={onBack} />
      </View>

      <View style={styles.destinationsButton}>
        <Button title='Destinations' onPress={onShowDestinations} />
      </View>

    </View>
  )
}


const styles = StyleSheet.create({
  map: {
    width: '100%',
    height: '100%'
  },
  destinationsButton: {
  position: 'absolute',
  top: 80,
  right: 20,
  },
  backButton: {
    position: 'absolute',
    top: 80,
    left: 20,
  },
})