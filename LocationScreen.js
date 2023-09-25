import React from 'react';
import { View, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import TabBar from './components/TabBar';

const MapScreen = () => {
  // Default starting position
  const initialRegion = {
    latitude: 10.7563251684,
    longitude: 78.651,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

  // Define an array of nearby locations with coordinates and titles
  const nearbyLocations = [
    {
      title: 'Nearby Wheelchair-Accessible Destination 1',
      latitude: 10.7563251684, // Offset the latitude for demonstration
      longitude: 78.651, // Offset the longitude for demonstration
    },
    {
      title: 'Nearby Wheelchair-Accessible Destination 2',
      latitude: 10.7563251684 - 0.015, // Offset the latitude for demonstration
      longitude: 78.651 - 0.015, // Offset the longitude for demonstration
    },
    {
      title: 'Nearby Accessible Restroom 1',
      latitude: 10.7563251684 + 0.02, // Offset the latitude for demonstration
      longitude: 78.651 - 0.02, // Offset the longitude for demonstration
    },
    {
      title: 'Nearby Wheelchair-Accessible Destination 1',
      latitude: 10.7563251684 + 0.011, // Offset the latitude for demonstration
      longitude: 78.651, // Offset the longitude for demonstration
    },
    {
      title: 'Nearby Wheelchair-Accessible Destination 2',
      latitude: 10.7563251684 - 0.025, // Offset the latitude for demonstration
      longitude: 78.651 - 0.015, // Offset the longitude for demonstration
    },
    {
      title: 'Nearby Accessible Restroom 1',
      latitude: 10.7563251684 + 0.22, // Offset the latitude for demonstration
      longitude: 78.651 - 0.02, // Offset the longitude for demonstration
    },
  ];

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={initialRegion}
      >
        {/* Map markers based on the nearby hardcoded locations */}
        {nearbyLocations.map((location, index) => (
          <Marker
            key={index}
            coordinate={{
              latitude: location.latitude,
              longitude: location.longitude,
            }}
            title={location.title}
          />
        ))}
      </MapView> 
      <TabBar/>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
});

export default MapScreen;
