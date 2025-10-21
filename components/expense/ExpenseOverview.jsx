import React, { useContext } from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Ionicons } from '@expo/vector-icons'
import Recent from '../../screens/expenseApp/Recent'
import Expenses from '../../screens/expenseApp/Expenses'
import colors from '../../utils/consts/colors'
import { View } from 'react-native'
import IconButton from './IconButton'
import { AuthContext } from '../../utils/context/auth/AuthContext'

const Tabs = createBottomTabNavigator();

export default function ExpenseOverview({navigation}) {
  const { logout } = useContext(AuthContext);
  function handleLogout() {
    logout();
  }
  return <Tabs.Navigator
    screenOptions={{
      headerTintColor: colors.white,
      headerStyle: {
        backgroundColor: colors.black,
      },
      tabBarActiveBackgroundColor: colors.mint,
      tabBarActiveTintColor: colors.mintDark,
      tabBarInactiveTintColor: colors.white,
      tabBarLabelStyle: {
        fontFamily: 'OpenSans-Bold',
      },
      tabBarBackground: () => <View style={{ flex: 1, backgroundColor: colors.black }} />,
      headerRight: () => <View style={{ flexDirection: 'row' }}>
        <IconButton navigation={navigation} navigateTo="Manage" mode="add" icon="add" size={24} color={colors.mint} />
        <IconButton icon="exit" size={24} color={colors.mint} onPress={() => handleLogout()} />
      </View>,
    }}
  >
    <Tabs.Screen name="Recent"
      options={{
        title: 'Recents',
        tabBarIcon: ({ color, size }) => (
          <Ionicons name="time" color={color} size={size} />
        ),
      }}
      component={Recent} />
    <Tabs.Screen name="Expenses"
      options={{
        title: 'Expenses',
        tabBarIcon: ({ color, size }) => (
          <Ionicons name="cash" color={color} size={size} />
        ),
      }} component={Expenses} />
  </Tabs.Navigator>
}
