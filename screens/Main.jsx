import React, { useContext, useState } from 'react'
import GuessApp from './guessGame/GuessApp';
import Playground from './Playground';
import MealsApp from './mealsApp/App';
import DrawerApp from './Drawer/App';
import ExpenseApp from './expenseApp/App';
import { AuthContextProvider } from '../utils/context/auth/AuthContext';
import Layout from '../components/game-guess/Layout';
import { AuthContext } from '../utils/context/auth/AuthContext';
import colors from '../utils/consts/colors';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from './Auth/Login';
import Register from './Auth/Register';
import { View, StyleSheet, Text, Button } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import App from './favPlaceApp/App';

const Stack = createNativeStackNavigator();

export default function Main() {
  const [app, setApp] = useState('favPlaceApp');
  const { token } = useContext(AuthContext);
  const mapApps = {
    guessGame: <GuessApp />,
    playground: <Playground />,
    mealsApp: <MealsApp />,
    drawerApp: <DrawerApp />,
    expenseApp: <ExpenseApp />,
    favPlaceApp: <App />,
  };
  
  const screenOptions = {
    headerTintColor: colors.white,
    headerStyle: {
      backgroundColor: colors.black,
    },
    headerBackTitle: 'Back',
    headerBackButtonMenuEnabled: false,
    headerBackButtonDisplayMode: 'minimal',
  }

  if(token === ''){
    return <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          ...screenOptions,
          headerShown: false,
          animation: 'slide_from_bottom',
        }}
      >
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Signup" component={Register} />
      </Stack.Navigator>
    </NavigationContainer>;
  }

  if(app === null){
    return <SafeAreaView style={styles.container}>
      <View style={styles.container}>
        <Text>Select an app</Text>
        <Button title="Guess Game" onPress={() => setApp('guessGame')} />
        <Button title="Playground" onPress={() => setApp('playground')} />
        <Button title="Meals App" onPress={() => setApp('mealsApp')} />
        <Button title="Drawer App" onPress={() => setApp('drawerApp')} />
        <Button title="Expense App" onPress={() => setApp('expenseApp')} />
        <Button title="Fav Place App" onPress={() => setApp('favPlaceApp')} />
      </View>
    </SafeAreaView>
  }
  
  return app === 'guessGame' ? (
      <Layout>{mapApps[app]}</Layout>
  ) : (
   mapApps[app]
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});