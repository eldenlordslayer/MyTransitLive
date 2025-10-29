// src/screens/MapScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function MapScreen() {
  // Default to Kuala Lumpur coordinates
  const initialRegion = {
    latitude: 3.1390,
    longitude: 101.6869,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={initialRegion}
        showsUserLocation={true}
        showsMyLocationButton={true}
      >
        {/* Add MRT station markers here */}
        <Marker
          coordinate={{ latitude: 3.1390, longitude: 101.6869 }}
          title="KL Sentral"
          description="Major transit hub"
        />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
});
