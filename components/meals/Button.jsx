import React from 'react'
import { View, Pressable, StyleSheet } from 'react-native'

export default function Button({ onPress, style, children }) {
  return <View style={styles.container}>
    <Pressable onPress={onPress} style={[styles.press, style]}>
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
    justifyContent: 'center',
    alignItems: 'center',
  },
});