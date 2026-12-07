import { Button, StyleSheet, Text, View } from 'react-native'
import MapView from 'react-native-maps'
import SearchBar from '../components/search'

export default function MapViewing({ onBack }) {
  return (
    <View style={styles.container}>
      <View>
        <SearchBar/>
      </View>

      <MapView style={styles.map} />

      <View style={styles.backButton}>
        <Button
          title='Back'
          onPress={onBack} />
      </View>

    </View>
  )
}


const styles = StyleSheet.create({
  map: {
    width: '100%',
    height: '100%'
  },
  backButton: {
    position: 'absolute',
    top: 80,
    left: 20,
  },
})