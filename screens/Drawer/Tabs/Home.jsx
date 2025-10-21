import React from 'react'
import { View, Text } from 'react-native'

export default function Home({
  route
}) {
  return (
    <View>
        <Text>Home {route.name}</Text>
    </View>
  )
}
