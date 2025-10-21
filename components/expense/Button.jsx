import React from 'react'
import { View, Text, StyleSheet, Pressable } from 'react-native'
import colors from '../../utils/consts/colors'

export default function Button({ onPress, style, children }) {
  return <View style={styles.container}>
    <Pressable onPress={onPress} style={({ pressed }) => ([styles.press, style, pressed && { opacity: 0.5 }])}>
      {children}
    </Pressable>
  </View>
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  press: {
    padding: 10,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
