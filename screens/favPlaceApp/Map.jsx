import React, { useCallback, useLayoutEffect, useState } from 'react'
import { StyleSheet, View, Alert } from 'react-native'
import MapView, { Marker } from 'react-native-maps';
import { useNavigation } from '@react-navigation/native';
import IconButton from '../../components/expense/IconButton';

export default function Map() {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const navigation = useNavigation();
  const region = {
    latitude: 40.71519169450141,
    longitude: -74.06390556088115,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  }

  function selectLocationHandler(event) {
    console.log('event', event)
    const lat = event.nativeEvent.coordinate.latitude;
    const lng = event.nativeEvent.coordinate.longitude;
    setSelectedLocation({ lat, lng });
  }

  const savePickedLocationHandler = useCallback(() => {
    if (selectedLocation) {
      navigation.navigate('AddPlace', { selectedLocation });
    } else {
      Alert.alert('No location selected', 'Please select a location on the map');
    }
  }, [selectedLocation]);

  useLayoutEffect(function () {
    navigation.setOptions({
      headerRight: ({ tintColor }) => <IconButton icon="save" onPress={savePickedLocationHandler} color={tintColor} />
    })
  }, [navigation, selectedLocation])

  return <>
    <MapView
      style={styles.map}
      initialRegion={region}
      onPress={selectLocationHandler}
    >
      {selectedLocation && <Marker coordinate={{ latitude: selectedLocation.lat, longitude: selectedLocation.lng }} />}
    </MapView >
  </>
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actions: {
    width: '100%',
    padding: 10,
    paddingHorizontal: 20,
    gap: 10,
  },
  map: {
    width: '100%',
    height: '100%',
  },
});
