import React from 'react'
import { View, FlatList } from 'react-native'
import MealItem from './MealItem'

export default function MealsList({ meals }) {
  return <View>
    <FlatList
      data={meals}
      alwaysBounceVertical={false}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => <MealItem item={item} />}
      keyExtractor={(item) => item.id}
    />
  </View>
}
