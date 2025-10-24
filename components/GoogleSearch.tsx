import 'react-native-get-random-values';
import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';

// Define the type for the selected location
type Location = {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
};

const SearchAddressForm: React.FC = () => {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(
    null,
  );

  const handlePlaceSelect = (data: any, details: any = null) => {
    // Extract location details from the selected place
    const { lat, lng } = details.geometry.location;
    setSelectedLocation({
      latitude: lat,
      longitude: lng,
      latitudeDelta: 0.0922,
      longitudeDelta: 0.0421,
    });
  };

  return (
    <View style={styles.container}>
      {/* Google Places Autocomplete Search Bar */}
      <GooglePlacesAutocomplete
        placeholder="Search Address"
        onPress={handlePlaceSelect}
        query={{
          key: 'YOUR_GOOGLE_PLACES_API_KEY', // Replace with your Google Places API key
          language: 'en', // Language of the results
        }}
        styles={{
          textInputContainer: styles.searchContainer,
          textInput: styles.searchInput,
        }}
        fetchDetails={true}
        enablePoweredByContainer={false}
      />

      {/* Map to Display Selected Location */}
      <MapView
        style={styles.map}
        region={
          selectedLocation || {
            latitude: 37.78825,
            longitude: -122.4324,
            latitudeDelta: 0.0922,
            longitudeDelta: 0.0421,
          }
        }
      >
        {selectedLocation && (
          <Marker coordinate={selectedLocation} title="Selected Location" />
        )}
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    backgroundColor: 'transparent',
    borderTopWidth: 0,
    borderBottomWidth: 0,
    marginHorizontal: 10,
    marginTop: 10,
  },
  searchInput: {
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 10,
    fontSize: 16,
    elevation: 3, // Shadow for Android
    shadowColor: '#000', // Shadow for iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  map: {
    flex: 1,
    marginTop: 10,
  },
});

export default SearchAddressForm;
