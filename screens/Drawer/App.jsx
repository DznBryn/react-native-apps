import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { StyleSheet } from 'react-native'
import { createDrawerNavigator } from '@react-navigation/drawer'
import Welcome from './Welcome'
import User from './User'
import colors from '../../utils/consts/colors'
import { Ionicons } from '@expo/vector-icons'
import DrawerContent from '../../components/drawer/DrawerContent'

const Drawer = createDrawerNavigator();

export default function App() {
  return <NavigationContainer>
    <Drawer.Navigator
    screenOptions={{
      headerTintColor: colors.white,
      headerStyle: {
        backgroundColor: colors.black,
      },
      contentStyle: {
        backgroundColor: colors.black,
      },
      drawerContentStyle: {
        backgroundColor: colors.black,
      },
      drawerActiveBackgroundColor: colors.burgundy,
      drawerActiveTintColor: colors.white,
      drawerInactiveTintColor: colors.white,
      drawerLabelStyle: {
        fontFamily: 'OpenSans-Bold',
        fontSize: 16,
      },
      drawerIcon: ({ color, size }) => (
        <Ionicons name="person" color={color} size={size} />
      ),
    }}
    >
      <Drawer.Screen name="Welcome" options={{
        title: 'Welcome',
      }} component={Welcome} />
      <Drawer.Screen name="User" options={{
        title: 'User',
      }} component={User} />
    </Drawer.Navigator>
  </NavigationContainer >
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'red',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
