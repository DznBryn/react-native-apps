import React from 'react'
import { View, Text, StyleSheet, Pressable } from 'react-native'

export default function PrimaryButton({ styling, textStyling, children, onPress = () => console.log(children), icon }) {
  return <Pressable
    android_ripple={{ color: '#ccc' }}
    onPress={onPress}
    style={({ pressed }) => ({
      ...styles.press,
      ...styling,
      ...icon && { height: 'auto' },
      ...pressed && { opacity: 0.5 }
    })}>
    {icon ? icon : null}
    <Text style={{ ...styles.text, ...textStyling }}>{children}</Text>
  </Pressable>

}

const styles = StyleSheet.create({
  press: {
    gap: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    textAlign: 'center',
    color: 'white',
    fontSize: 16,
  },
});