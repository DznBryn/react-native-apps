import React from 'react'

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import colors from '../../utils/consts/colors';
import Categories from './Categories';
import Meals from './Meals';
import MealDetails from './MealDetails';
import Button from '../../components/meals/Button';
import { Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CategoriesDrawer from '../../components/meals/Drawer';
import Favorites from './Favorites';
import FavoritesContextProvider from '../../utils/context/meals/FavoritesContext';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <FavoritesContextProvider>
        <Stack.Navigator screenOptions={{
          headerTintColor: colors.white,
          headerStyle: {
            backgroundColor: colors.black,
          },
          contentStyle: {
            backgroundColor: '#eee',
          },
        }} initialRouteName="MealsCategories">
          <Stack.Screen name="MealsCategories" options={{
            title: 'Meal Categories',
            headerShown: false,
          }} component={CategoriesDrawer} />
          <Stack.Screen name="Meals" options={({ route }) => ({ title: `${route.params.title} Meals` })} component={Meals} />
          <Stack.Screen name="MealDetails"
            options={({ route }) => ({
              title: `${route.params.title}`,
            })} component={MealDetails} />
        </Stack.Navigator>
      </FavoritesContextProvider>
    </NavigationContainer>
  )
}