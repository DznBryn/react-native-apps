import { NavigationContainer } from '@react-navigation/native'
import React, { useContext, useEffect, useState } from 'react'

import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Manage from './Manage';
import ExpenseOverview from '../../components/expense/ExpenseOverview';
import colors from '../../utils/consts/colors';
import ExpenseContextProvider from '../../utils/context/expense/Expense';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Login from '../Auth/Login';
import Register from '../Auth/Register';
import { AuthContext } from '../../utils/context/auth/AuthContext';
import IconButton from '../../components/expense/IconButton';

const Stack = createNativeStackNavigator();

export default function App() {
  const { logout } = useContext(AuthContext);
  const screenOptions = {
    headerTintColor: colors.white,
    headerStyle: {
      backgroundColor: colors.black,
    },
    headerBackTitle: 'Back',
    headerBackButtonMenuEnabled: false,
    headerBackButtonDisplayMode: 'minimal',
  }


  return <ExpenseContextProvider>
    <GestureHandlerRootView>
      <NavigationContainer>
      
          <Stack.Navigator
            screenOptions={{
              ...screenOptions,
              presentation: "modal",
              animation: 'slide_from_bottom',
              headerRight: () => <IconButton  icon="exit" size={24} color={colors.mint} onPress={logout} />,
            }}
          >
            <Stack.Screen name="ExpenseOverview"
              options={{
                headerShown: false,
              }}
              component={ExpenseOverview} />
            <Stack.Screen name="Manage" component={Manage} />
          </Stack.Navigator>
     
      </NavigationContainer>
    </GestureHandlerRootView>
  </ExpenseContextProvider>

}
