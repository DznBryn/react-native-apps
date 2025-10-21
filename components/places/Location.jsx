import React, { useEffect, useState } from 'react'
import PrimaryButton from '../ui/PrimaryButton'
import { Ionicons } from '@expo/vector-icons'
import colors from '../../utils/consts/colors'
import { View, Alert, StyleSheet, Image, Text } from 'react-native'
import * as expoLocation from 'expo-location'
import { getMapPreview } from '../../utils/location'
import { useNavigation, useRoute } from '@react-navigation/native'

export default function Location() {
  const [location, setLocation] = useState(null)
  const navigation = useNavigation();
  const route = useRoute();
  const { selectedLocation } = route.params || {
    selectedLocation: null,
  };
  const verifyPermissions = async () => {
    const { status } = await expoLocation.requestForegroundPermissionsAsync()
    if (status !== expoLocation.PermissionStatus.GRANTED) {
      Alert.alert('Permission denied', 'You need to grant permission to use the location')
      return false
    }
    return true
  }
  const getLocation = async () => {
    const hasPermission = await verifyPermissions()
    if (!hasPermission) {
      return
    }
    const location = await expoLocation.getCurrentPositionAsync()
    console.log('location', location)
    setLocation(location)
  }
  const pickLocation = async () => {
    const hasPermission = await verifyPermissions()
    if (!hasPermission) {
      return
    }
    navigation.navigate('Map')
  }

  useEffect(() => {
    if (selectedLocation) {
      setLocation({
        coords: {
          latitude: selectedLocation.lat,
          longitude: selectedLocation.lng,
        },
      })
    }
    console.log('selectedLocation', selectedLocation)
  }, [selectedLocation])
  
  return <View style={styles.container}>
    <View style={styles.mapPreview}>
      {location ? <Image source={{ uri: getMapPreview(location.coords.latitude, location.coords.longitude) }} style={styles.mapImage} /> : <Text>No location selected</Text>}
    </View>
    <View style={styles.buttonContainer}>
      <PrimaryButton
        onPress={getLocation}
        styling={styles.button}
        textStyling={styles.buttonText}
        icon={<Ionicons name="locate" size={24} color={colors.white} />}
      >
        Locate User
      </PrimaryButton>
      <PrimaryButton
        onPress={pickLocation}
        styling={styles.button}
        icon={<Ionicons name="map" size={24} color={colors.white} />}
        textStyling={styles.buttonText}
      >
        Pick on Map
      </PrimaryButton>
    </View>
  </View>
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 10,
  },
  buttonContainer: {
    width: '100%',
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    width: 'auto',
    maxWidth: '100%',
    backgroundColor: colors.black,
    padding: 10,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapPreview: {
    width: '100%',
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
});
