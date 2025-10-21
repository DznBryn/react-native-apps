import React from 'react'
import { FlatList, StyleSheet } from 'react-native'
import { CATEGORIES } from '../../data/meals/dummy-data'
import CategoryItem from '../../components/meals/CategoryItem'

export default function Categories() {
  return <FlatList
    style={styles.container}
    data={CATEGORIES}
    renderItem={({ item }) => <CategoryItem item={item} />}
    keyExtractor={(item) => item.id}
    numColumns={2}
  />
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
});