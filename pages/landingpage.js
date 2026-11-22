import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';


export default function Landing({ onStart }) {

  return (
    <View style={styles.container}>
      <Text>Trippy</Text>
      <Button
      title='Start'
      color='red'
       onPress={onStart}/>
      
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFA213',
    alignItems: 'center',
    justifyContent: 'center',
  }
})