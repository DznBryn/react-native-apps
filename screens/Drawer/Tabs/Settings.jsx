import React from 'react'
import { View, Text } from 'react-native'

export default function Settings({
  route
}) {
  return (
    <View>
        <Text>Settings {route.name}</Text>
    </View>
  )
}
