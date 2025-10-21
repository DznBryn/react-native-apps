import React from 'react'
import { Pressable, StyleSheet } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import colors from '../../utils/consts/colors'

  export default function IconButton({navigation, navigateTo = 'Manage', mode = 'add', icon = 'add', size = 24, color = colors.mintDark, style, onPress}) {
  return (
    <Pressable android_ripple={{ color: '#ccc' }}
    style={({ pressed }) => ({
      ...styles.press,
      ...style,
      ...pressed && { opacity: 0.5 }
    })}
    onPress={onPress ? onPress : () => navigation.navigate(navigateTo, { mode: mode })}>
      <Ionicons name={icon} color={color} size={size} />
      </Pressable>
  )
}

const styles = StyleSheet.create({
  press: {
    padding: 10,
  },
});
