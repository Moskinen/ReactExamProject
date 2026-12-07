import * as Location from 'expo-location'

export async function geocodeAddress(query) {
  const trimmed = query.trim()
  if (!trimmed) return null

  const { status } = await Location.requestForegroundPermissionsAsync()
  if (status !== 'granted') {
    throw new Error('Location permission was denied')
  }

  const results = await Location.geocodeAsync(trimmed)
  return results.length ? results[0] : null
}