export default function longPress(e, setMarkers) {
  const marker = e.nativeEvent.coordinate;
  setMarkers(prevMarkers => [...prevMarkers, marker]);
}
