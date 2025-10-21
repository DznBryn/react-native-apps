import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import Places from './Places'
import AddPlace from './AddPlace'
import colors from '../../utils/consts/colors'
import IconButton from '../../components/expense/IconButton'
import Map from './Map'

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{
        headerTintColor: colors.white,
        headerStyle: {
          backgroundColor: colors.black,
        },
        headerTransparent: true,
        headerBlurEffect: 'light',
      }}>
        <Stack.Screen name="Places"
        options={({ navigation }) => ({
          headerRight: ({ tintColor }) => {
            return <IconButton icon="add" size={24} color={tintColor} onPress={() => navigation.navigate('AddPlace')} />
          },
        })}
        component={Places} />
        <Stack.Screen name="AddPlace" options={{
          presentation: 'modal',
        }} component={AddPlace} />
        <Stack.Screen name="Map" options={{
          presentation: 'modal',
        }}component={Map} />
      </Stack.Navigator>
    </NavigationContainer>
    )
}
