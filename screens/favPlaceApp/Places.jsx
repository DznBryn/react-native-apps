import React from 'react'
import { View } from 'react-native'
import PlaceList from '../../components/places/PlaceList'
import { StyleSheet } from 'react-native'
import colors from '../../utils/consts/colors'

export default function Places() {
  return <View style={styles.container}>
    <PlaceList places={[]} />
  </View>
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
