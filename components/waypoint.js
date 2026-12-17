export default function longPress(e, setMarkers) {
  const { latitude, longitude } = e.nativeEvent.coordinate;
  setMarkers((prev) => [...prev, { latitude, longitude }]);
}