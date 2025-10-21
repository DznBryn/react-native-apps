import React from 'react'
import { View, StyleSheet } from 'react-native'
import colors from '../../utils/consts/colors'

export default function Card({ children }) {
  return (
    <View style={styles.inputContainer}>{children}</View>
  )
}

const styles = StyleSheet.create({
  inputContainer: {
    width: '80%',
    padding: 20,
    borderRadius: 10,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.burgundyDark,
    gap: 25,
    elevation: 4, // for android
    shadowColor: 'black', // for ios
    shadowOffset: { width: 0, height: 2 }, // for ios
    shadowRadius: 6, // for ios
    shadowOpacity: 0.25, // for ios
  },
});