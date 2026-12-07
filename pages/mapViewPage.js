import { Alert, Button, StyleSheet, Text, View } from 'react-native'
import { useRef, useState } from 'react'
import MapView, {Marker} from 'react-native-maps'
import longPress from '../components/waypoint'
import SearchBar from '../components/search'
import { geocodeAddress } from '../services/geocoding'



export default function MapViewing({ onBack, onShowDestinations }) {
  const [markers, setMarkers] = useState([]);
export default function MapViewing({ onBack }) {
  const mapRef = useRef(null)
  const [markers, setMarkers] = useState([])

  const handleSearch = async (query) => {
    try {
      const coordinate = await geocodeAddress(query)
      if(!coordinate) {
        Alert.alert('Not found', 'No location matched that address.')
        return
      }
      setMarkers((previous) => [...previous, coordinate])
      mapRef.current?.animateToRegion(
        {...coordinate, latitudeDelta: 0.01, longitudeDelta: 0.01},
        500
      )
    } catch (e) {
       console.log('Search error:', e.message)
       Alert.alert('Error',  e.message)
    }
  }

  return (
    <View style={styles.container}>
      <View>
        <SearchBar onSearch={handleSearch}/>
      </View>

      <MapView
        ref={mapRef}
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
    top: 90,
    left: 20,
  },
})