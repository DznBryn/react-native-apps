import React, { useContext } from 'react'
import { mapScreens } from '../../components/game-guess/Layout'
import { SafeAreaView } from 'react-native-safe-area-context'
import StartGameContext from '../../utils/context/StartGameContext'
import { StyleSheet } from 'react-native'

export default function GuessApp() {
  const { screen } = useContext(StartGameContext);
  const ScreenComponent = mapScreens[screen];
  return <SafeAreaView style={styles.container}>
      <ScreenComponent />
    </SafeAreaView>
  
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
});
