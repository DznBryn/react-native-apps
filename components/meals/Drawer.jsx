import React, { useLayoutEffect } from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer'
import Categories from '../../screens/mealsApp/Categories'
import Favorites from '../../screens/mealsApp/Favorites'
import colors from '../../utils/consts/colors'
import { Ionicons } from '@expo/vector-icons'

const Drawer = createDrawerNavigator();

export default function CategoriesDrawer({navigation}) {
  useLayoutEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, [navigation]);
  return (
    <Drawer.Navigator screenOptions={{
      headerTintColor: colors.white,
      headerStyle: {
        backgroundColor: colors.black,
      },
      sceneContainerStyle: {
        backgroundColor: colors.black,
      },
      drawerContentStyle: {
        backgroundColor: colors.black,
      },
      drawerActiveBackgroundColor: colors.white,
      drawerActiveTintColor: colors.black,
      drawerInactiveTintColor: colors.white,
      drawerLabelStyle: {
        fontFamily: 'OpenSans-Bold',
        fontSize: 16,
      },
      drawerItemStyle: {
        borderRadius:0,
      },
      drawerIcon: ({ color, size }) => (
        <Ionicons name="list" color={color} size={size} />
      ),
    }}>
      <Drawer.Screen name="Categories" component={Categories} options={{
        title: 'Meal Categories',
      }} />
      <Drawer.Screen name="Favorites" component={Favorites} options={{
        title: 'Favorites',
        drawerIcon: ({ color, size }) => (
          <Ionicons name="heart" color={color} size={size} />
        ),
      }} />
    </Drawer.Navigator>
  )
}
