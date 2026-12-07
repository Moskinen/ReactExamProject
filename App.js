import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import Landing from './pages/landingpage'
import MapViewing from './pages/mapViewPage';
import DestinationPage from './pages/destinationsPage'

export default function App() {
  const [screen, setScreen] = useState('landing');

  return (
    <View style={{ flex: 1 }}>
      {screen === 'landing' && <Landing onStart={() => setScreen('map')} />}
      {screen === 'map' && <MapViewing onBack={() => setScreen('landing')} onShowDestinations={() => setScreen('destinations')} />}
      {screen === 'destinations' && <DestinationPage onBack={() => setScreen('map')} />}
    </View>
  );
}
