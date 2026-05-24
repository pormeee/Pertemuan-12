import { useState } from 'react';

import {
  View,
  Text,
  Button,
  Image,
  StyleSheet,
  Alert,
} from 'react-native';

import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';

import * as MediaLibrary from 'expo-media-library';
import * as Sharing from 'expo-sharing';

export default function ProfileScreen() {

  const [image, setImage] = useState(null);

  const pickImage = async () => {

    const result =
      await ImagePicker.launchImageLibraryAsync({
        mediaTypes:
          ImagePicker.MediaTypeOptions.Images,

        allowsEditing: true,

        quality: 0.8,
      });

    if (!result.canceled) {

      const uri = result.assets[0].uri;

      // resize gambar
      const resized =
        await ImageManipulator.manipulateAsync(
          uri,
          [{ resize: { width: 800 } }],
          {
            compress: 0.7,
            format:
              ImageManipulator.SaveFormat.JPEG,
          }
        );

      setImage(resized.uri);
    }
  };

  // simpan ke galeri
  const saveImage = async () => {

    if (!image) return;

    const { status } =
      await MediaLibrary.requestPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert(
        'Izin ditolak',
        'Akses galeri diperlukan'
      );
      return;
    }

    await MediaLibrary.saveToLibraryAsync(image);

    Alert.alert(
      'Berhasil',
      'Foto berhasil disimpan'
    );
  };

  // share gambar
  const shareImage = async () => {

    if (!image) return;

    const available =
      await Sharing.isAvailableAsync();

    if (!available) {
      Alert.alert(
        'Error',
        'Fitur share tidak tersedia'
      );
      return;
    }

    await Sharing.shareAsync(image);
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Profile Screen
      </Text>

      <Button
        title="Pilih Gambar"
        onPress={pickImage}
      />

      {image && (
        <>
          <Image
            source={{ uri: image }}
            style={styles.image}
          />

          <Button
            title="Simpan ke Gallery"
            onPress={saveImage}
          />

          <Button
            title="Share Gambar"
            onPress={shareImage}
          />
        </>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#f5f7fa',
    padding: 20,
    paddingTop: 50,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#007bff',
  },

  image: {
    width: 300,
    height: 300,
    borderRadius: 25,
    marginVertical: 20,
  },
});