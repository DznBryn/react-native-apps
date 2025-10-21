import React, { useState } from 'react'
import { LinearGradient } from 'expo-linear-gradient'
import { ImageBackground, StyleSheet } from 'react-native'
import colors from '../../utils/consts/colors'
import StartGameContext from '../../utils/context/StartGameContext';
import StartGameScreen from '../../screens/guessGame/StartGameScreen';
import GameScreen from '../../screens/guessGame/GameScreen';
import GameOverScreen from '../../screens/guessGame/GameOverScreen';

export const mapScreens = {
  startGame: StartGameScreen,
  game: GameScreen,
  gameOver: GameOverScreen,
};

export default function Layout({ children }) {
  const [screen, setScreen] = useState('startGame');
  const [userNumber, setUserNumber] = useState(20);
  const value = { screen, userNumber, setScreen, setUserNumber };
  return <StartGameContext.Provider value={value}>
    <LinearGradient colors={[colors.burgundyDark, colors.yellow]} style={styles.container}>
      <ImageBackground
        source={require('../../assets/images/background.jpg')}
        resizeMode='cover'
        style={{
          ...styles.container,
        }}
        imageStyle={{
          opacity: 0.2,
        }}>
        {children}
      </ImageBackground>
    </LinearGradient>
  </StartGameContext.Provider>
}


const styles = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
});