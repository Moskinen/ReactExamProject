import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';


export default function Landing() {
  return (
    <View style={styles.container}>
      <Text>Trippy</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFA213',
    alignItems: 'center',
    justifyContent: 'center',
  },
});