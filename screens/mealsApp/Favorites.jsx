import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import MealsList from '../../components/meals/MealsList'
import { useContext } from 'react'
import { FavoritesContext } from '../../utils/context/meals/FavoritesContext'
import { MEALS } from '../../data/meals/dummy-data'
import colors from '../../utils/consts/colors'
import Button from '../../components/meals/Button'

export default function Favorites({ navigation }) {
  const { favorites } = useContext(FavoritesContext);
  const meals = MEALS.filter(meal => favorites.includes(meal.id));
  return (
    <View style={{
      flex: 1,
    }}>
      {meals.length > 0 ? 
      <MealsList meals={meals} /> : 
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ fontFamily: 'OpenSans-Bold', fontSize: 16, textAlign: 'center', color: colors.black }}>No favorites found</Text>
          <Button onPress={() => navigation.navigate('Categories')} style={styles.button}>
          <Text style={{ fontFamily: 'OpenSans-Bold', fontSize: 16, textAlign: 'center', color: colors.white }}>Go to meals</Text>
        </Button>
      </View>}
    </View>
  )
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.black,
    padding: 10,
    paddingHorizontal: 20,
    borderRadius: 10,

    marginTop: 20,
  },
});