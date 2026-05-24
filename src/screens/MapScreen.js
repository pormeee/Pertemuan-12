import { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import * as Location from 'expo-location';

import MapView, {
  Marker,
} from 'react-native-maps';

export default function MapScreen() {
  const [location, setLocation] =
    useState(null);

  const [errorMsg, setErrorMsg] =
    useState(null);

  useEffect(() => {
    (async () => {
      // minta permission lokasi
      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        setErrorMsg('Izin lokasi ditolak');
        return;
      }

      // ambil lokasi sekarang
      const currentLocation =
        await Location.getCurrentPositionAsync({
          accuracy:
            Location.Accuracy.High,
        });

      setLocation(currentLocation.coords);
    })();
  }, []);

  if (errorMsg) {
    return (
      <View style={styles.center}>
        <Text>{errorMsg}</Text>
      </View>
    );
  }

  if (!location) {
    return (
      <View style={styles.center}>
        <Text>Mengambil lokasi...</Text>
      </View>
    );
  }

  return (
    <MapView
      style={{ flex: 1 }}
      showsUserLocation={true}
      region={{
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      }}
    >
      <Marker
        coordinate={{
          latitude: location.latitude,
          longitude: location.longitude,
        }}
        title="Lokasi Saya"
        description="Posisi saat ini"
      />
    </MapView>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});