import React from 'react';
import { View, SafeAreaView, StyleSheet, Platform } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import BottomNav from '@/components/BottomNav';

export default function Maps() {
  const initialRegion = {
    latitude: 4.8242, // Port Harcourt Latitude
    longitude: 7.0336, // Port Harcourt Longitude
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mapContainer}>
        <MapView
          style={StyleSheet.absoluteFill}
          provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
          initialRegion={initialRegion}
          showsUserLocation
          showsMyLocationButton
          mapType="terrain"
        />
      </View>
      <BottomNav />
    </SafeAreaView>
  );
}

// import React, { useEffect, useState } from 'react';
// import Mapbox, { Camera, LocationPuck, MapView } from '@rnmapbox/maps';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { View, Text, StyleSheet } from 'react-native';
// import * as Location from 'expo-location';

// Mapbox.setAccessToken('your_mapbox_token'); // Move to top level

// const Maps = () => {
//   const [location, setLocation] =
//     useState<Location.LocationObjectCoords | null>(null);

//   useEffect(() => {
//     (async () => {
//       let { status } = await Location.requestForegroundPermissionsAsync();
//       if (status !== 'granted') {
//         console.warn('Permission to access location was denied');
//         return;
//       }

//       let loc = await Location.getCurrentPositionAsync({
//         accuracy: Location.Accuracy.Highest, // get fresh location
//       });

//       console.log('Fetched location:', loc.coords);
//       setLocation(loc.coords);
//     })();
//   }, []);

//   if (!location) {
//     return (
//       <SafeAreaView style={styles.container}>
//         <Text>Getting your location...</Text>
//       </SafeAreaView>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.mapContainer}>
//         <MapView
//           style={styles.map}
//           //   styleURL="mapbox://styles/mapbox/streets-v11"
//         >
//           <Camera
//             centerCoordinate={[location.longitude, location.latitude]}
//             animationMode="flyTo"
//             animationDuration={1000}
//             followUserLocation
//             followZoomLevel={16}
//           />
//           <LocationPuck
//             puckBearing="heading"
//             puckBearingEnabled
//             pulsing={{ isEnabled: true }}
//           />
//         </MapView>
//       </View>
//     </SafeAreaView>
//   );
// };

// export default Maps;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  mapContainer: {
    flex: 1,
    padding: 16,
  },
  map: { flex: 1 },
});
