import { useRef, useState } from 'react';
import {
  View,
  Text,
  Button,
  Image,
  StyleSheet,
} from 'react-native';

import { CameraView, useCameraPermissions } from 'expo-camera';

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();

  const [photo, setPhoto] = useState(null);
  const [facing, setFacing] = useState('back');

  const cameraRef = useRef(null);

  const takePicture = async () => {
    if (!cameraRef.current) return;

    const result = await cameraRef.current.takePictureAsync({
      quality: 0.7,
    });

    setPhoto(result.uri);
  };

  const toggleCamera = () => {
    setFacing((current) =>
      current === 'back' ? 'front' : 'back'
    );
  };

  if (!permission?.granted) {
    return (
      <View style={styles.center}>
        <Text>Kamera membutuhkan izin</Text>

        <Button
          title="Izinkan Kamera"
          onPress={requestPermission}
        />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <CameraView
        ref={cameraRef}
        style={{ flex: 1 }}
        facing={facing}
      >
        <View style={styles.controls}>
          <Button
            title="Flip"
            onPress={toggleCamera}
          />

          <Button
            title="Foto"
            onPress={takePicture}
          />
        </View>
      </CameraView>

      {photo && (
        <Image
          source={{ uri: photo }}
          style={styles.preview}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },

  controls: {
    position: 'absolute',
    bottom: 40,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },

  preview: {
    width: '100%',
    height: 200,
  },
});