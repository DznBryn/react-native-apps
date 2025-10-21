import React from 'react'
import { View, Text, StyleSheet } from 'react-native'

export default function DrawerContent(props) {
  console.log(props)
  return (
    <View>
      <Text style={styles.text}>DrawerContent</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  text: {
    color: 'white',
    fontFamily: 'OpenSans-Bold',
    fontSize: 16,
  },
});