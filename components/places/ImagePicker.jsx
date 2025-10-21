import React, { useState } from 'react'
import { View, Text, Button, Image, StyleSheet, Alert } from 'react-native'
import * as ImgPicker from 'expo-image-picker';
import PrimaryButton from '../ui/PrimaryButton';
import colors from '../../utils/consts/colors';
import { Ionicons } from '@expo/vector-icons';


export default function ImagePicker() {
  const [image, setImage] = useState(null)
  const [cameraPermissionInformation, requestCameraPermission] = ImgPicker.useCameraPermissions()
  const { PermissionStatus } = ImgPicker

  const takeImage = async () => {
    try {
      if (cameraPermissionInformation.status !== PermissionStatus.UNDETERMINED) {
        const permissionResponse = await requestCameraPermission()

        if (permissionResponse.status !== PermissionStatus.GRANTED) {
          Alert.alert('Permission denied', 'You need to grant permission to use the camera')
          return
        }

        const result = await ImgPicker.launchCameraAsync({
          mediaTypes: ['images', 'videos'],
          allowsEditing: true,
          quality: 1,
          aspect: [16, 9],
        })

        if (!result.canceled) {
          setImage(result.assets[0])
        }
        return
      }

      if (cameraPermissionInformation.status === PermissionStatus.DENIED) {
        Alert.alert('Permission denied', 'You need to grant permission to use the camera')
        return
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong')
    }
  }
  return <View style={styles.container}>
    {image ?
      <Image source={{ uri: image.uri }} style={styles.image({ height: image.height, width: image.width })} /> :
      <View style={styles.imageContainer}>
        <Ionicons name="camera" size={24} color={colors.white} />
      </View>
    }
    <PrimaryButton onPress={takeImage} styling={styles.button} icon={<Ionicons name={image ? "trash" : "camera"} size={24} color={colors.white} />}>{image ? 'Remove Photo' : 'Take Photo'}</PrimaryButton>
  </View>
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    minHeight: 300,
    gap: 10,
    padding: 10,
    paddingHorizontal: 20,
    maxHeight: 370,
  },
  image: ({ height, width }) => ({
    width: width,
    height: height,
    maxHeight: "100%",
    maxWidth: "100%",
    resizeMode: 'contain',
    backgroundColor: '#ccc',
  }),
  button: {
    backgroundColor: colors.black,
    padding: 10,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  imageContainer: {
    width: '100%',
    height: '70%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ccc',
  },
});
