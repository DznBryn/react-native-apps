import React, { useLayoutEffect } from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from './Tabs/Home';
import Settings from './Tabs/Settings';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function User({route}) {
  console.log(route);

  return <Tab.Navigator screenOptions={{
    headerShown: false,
  }}>
    <Tab.Screen name="Home" component={Home} options={{
      headerTitle: 'Home',
      tabBarIcon: () => <Ionicons name="home" size={24} color="black" />
    }} />
    <Tab.Screen name="Settings" component={Settings} options={{
      headerTitle: 'Settings',
      tabBarIcon: () => <Ionicons name="settings" size={24} color="black" />
    }} />
  </Tab.Navigator>
}
