import { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Vibration,
} from 'react-native';

import {
  Accelerometer,
} from 'expo-sensors';

export default function SensorScreen() {

  const [data, setData] = useState({
    x: 0,
    y: 0,
    z: 0,
  });

  const [shake, setShake] =
    useState(false);

  useEffect(() => {

    Accelerometer.setUpdateInterval(100);

    const subscription =
      Accelerometer.addListener(
        (accelerometerData) => {

          setData(accelerometerData);

          const total =
            Math.abs(accelerometerData.x) +
            Math.abs(accelerometerData.y) +
            Math.abs(accelerometerData.z);

          // deteksi shake
          if (total > 2.5) {

            setShake(true);

            Vibration.vibrate(200);

          } else {

            setShake(false);
          }
        }
      );

    // cleanup
    return () => {
      subscription.remove();
    };

  }, []);

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Sensor Screen
      </Text>

      <Text>
        X: {data.x.toFixed(2)}
      </Text>

      <Text>
        Y: {data.y.toFixed(2)}
      </Text>

      <Text>
        Z: {data.z.toFixed(2)}
      </Text>

      <Text
        style={{
          fontSize: 24,
          color: shake ? 'red' : 'green',
          marginTop: 20,
        }}
      >
        {shake
          ? 'SHAKE DETECTED!'
          : 'NORMAL'}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f7fa',
    gap: 12,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#007bff',
    marginBottom: 20,
  },
});