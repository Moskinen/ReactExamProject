import { Alert, Button, Modal, StyleSheet, TextInput, View } from 'react-native'
import { useRef, useState } from 'react'
import MapView, {Marker} from 'react-native-maps'
import longPress from '../components/waypoint'
import SearchBar from '../components/search'
import { geocodeAddress } from '../services/geocoding'
import { saveRoute } from '../components/create'

export default function MapViewing({ onBack, onShowDestinations }) {
  const mapRef = useRef(null)
  const [markers, setMarkers] = useState([]);
  const [routeName, setRouteName] = useState('')
  const [askName, setAskName] = useState(false)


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

  const handleSavePress = () => {
    if (markers.length === 0) {
      Alert.alert('Nothing to save', 'Add at least one waypoint first.')
      return
    }
    setAskName(true)
  }

  const handleConfirmSave = async () => {
    try {
      await saveRoute(markers, routeName)
      setMarkers([])
      setRouteName('')
      setAskName(false)
    } catch (e) {
      Alert.alert('Error', 'Could not save the route.')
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

      <View style={styles.saveButton}>
        <Button title='Save route' onPress={handleSavePress} />
      </View>
    
      <Modal visible={askName}>
        <TextInput placeholder='Route name' value={routeName} onChangeText={setRouteName} />
        <Button title='Save' onPress={handleConfirmSave} />
        <Button title='Cancel' onPress={() => setAskName(false)} />
      </Modal>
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
  saveButton: {
    position: 'absolute',
    bottom: 50,
    right: 20,
  },
})