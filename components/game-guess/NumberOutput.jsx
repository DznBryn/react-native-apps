import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import colors from '../../utils/consts/colors'

export default function NumberOutput({ children }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{children}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    minWidth: 110,
    borderWidth: 4,
    borderColor: colors.yellow,
    borderRadius: 100,
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 36,
    fontFamily: 'OpenSans-Bold',
    color: colors.yellow,
    textAlign: 'center',
  },
});