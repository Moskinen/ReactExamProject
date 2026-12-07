import { createInstance } from "./create";

export default async function longPress(e, setMarkers) {
  const marker = e.nativeEvent.coordinate;

  setMarkers(prevMarkers => [...prevMarkers, marker]);

  try {
    await createInstance(marker.latitude, marker.longitude);
  } catch (error) {
    setMarkers(prevMarkers => prevMarkers.filter(m => m !== marker));
  }
}