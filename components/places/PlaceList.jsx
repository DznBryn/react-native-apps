import React from 'react'
import { FlatList, View, Text, StyleSheet } from 'react-native'
import PlaceItem from './PlaceItem'
import colors from '../../utils/consts/colors'

export default function PlaceList({places}) {
  if(!places || places.length === 0) {
    return <View style={styles.container}>
      <Text style={styles.text}>No places found</Text>
    </View>
  }
  return <FlatList
    data={places}
    alwaysBounceVertical={false}
    showsVerticalScrollIndicator={false}
    renderItem={({ item }) => <PlaceItem item={item} />}
    keyExtractor={(item) => item.id}
  />
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontFamily: 'OpenSans-Bold',
    fontSize: 16,
  },
});
