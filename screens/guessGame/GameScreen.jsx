import React, { useContext, useEffect, useState } from 'react'
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native'
import PrimaryButton from '../../components/ui/PrimaryButton'
import Title from '../../components/game-guess/Title'
import NumberOutput from '../../components/game-guess/NumberOutput'
import Card from '../../components/game-guess/Card'
import colors from '../../utils/consts/colors'
import Modal from '../../components/game-guess/Modal'
import StartGameContext from '../../utils/context/StartGameContext'

let loopCount = 0;
let minBoundary = 1;
let maxBoundary = 100;

export default function GameScreen() {
  const { setScreen: onGameOver, userNumber } = useContext(StartGameContext);
  const [randomNumber, setRandomNumber] = useState(generateRandomNumber(1, 100, userNumber));
  const [rounds, setRounds] = useState([]);
  const [tryAgain, setTryAgain] = useState(false);

  const handleGuess = (direction) => {
    if (randomNumber === userNumber) {
      setTryAgain(true);
      return;
    }
    if (direction === 'lower' && randomNumber < userNumber || direction === 'higher' && randomNumber > userNumber) {
      Alert.alert('Don\'t lie!', 'You know that this is wrong...', [{ text: 'Sorry!', style: 'cancel' }]);
      return;
    }
    if (direction === 'lower') {
      maxBoundary = randomNumber;
    } else {
      minBoundary = randomNumber + 1;
    }
    console.log({ minBoundary, maxBoundary, randomNumber });
    const newRandomNumber = generateRandomNumber(minBoundary, maxBoundary, randomNumber);
    setRandomNumber(newRandomNumber);
    setRounds((prevState) => [...prevState, { id: Date.now(), number: newRandomNumber, direction: direction }]);

  }

  useEffect(() => {
    if (randomNumber === userNumber) {
      setTryAgain(true);
    }
  }, [randomNumber, userNumber])

  return <View style={styles.container}>
    <Title
      style={{
        backgroundColor: colors.burgundyDark,
      }}
    >Opponent's Guess</Title>

    <NumberOutput>{randomNumber}</NumberOutput>
    <Card>
      <Text style={styles.inputTitle}>Higher or lower?</Text>
      <View style={styles.buttonContainer}>
        <PrimaryButton styling={styles.button}
          textStyling={styles.buttonText}
          onPress={() => handleGuess('lower')}>-</PrimaryButton>
        <PrimaryButton styling={styles.button}
          textStyling={styles.buttonText}
          onPress={() => handleGuess('higher')}>+</PrimaryButton>
      </View>
    </Card>
    {/* LOG ROUNDS */}
    <View style={{
      flex: 1,
      width: '100%',
      alignItems: 'center',
      justifyContent: 'flex-start',
      gap: 20,
    }}>
      <Title
        style={{
          backgroundColor: colors.burgundyDark,
        }}
      >Rounds</Title>
      <View style={styles.roundsContainer}>
        <FlatList
          data={rounds}
          showsVerticalScrollIndicator={false}
          style={styles.roundsList}
          contentContainerStyle={{
            width: '100%',


          }}
          renderItem={({ item }) => (
            <View style={styles.roundItem}>
              <Text>{item.number} {item.direction}</Text>
            </View>
          )}
          keyExtractor={(item) => item.id.toString()}
        />
      </View>
    </View>
    <Modal visible={tryAgain} onRequestClose={() => setTryAgain(false)}>
      <Text style={styles.modalText}>You win!</Text>
      <View style={styles.modalButtonContainer}>
        <PrimaryButton styling={styles.modalButton} onPress={() => {
          setTryAgain(false);
          onGameOver('startGame');
        }}>Play Again</PrimaryButton>
        <PrimaryButton styling={styles.modalButton} onPress={() => {
          setTryAgain(false);
          onGameOver('gameOver');
        }}>Quit</PrimaryButton>
      </View>
    </Modal>
  </View>

}

export function generateRandomNumber(min, max, excludedNumber) {
  const randomNumber = Math.floor(Math.random() * (max - min)) + min;
  if (randomNumber === excludedNumber) {
    console.log('loopCount', loopCount);
    loopCount++;
    return generateRandomNumber(min, max, excludedNumber);
  }
  loopCount = 0;
  return randomNumber;
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: 50,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 50,
  },
  button: {
    borderRadius: 100,
    overflow: 'hidden',
    borderColor: colors.yellow,
    borderWidth: 4,
    padding: 0,
    width: 60,
    height: 60,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.yellow,
  },
  inputTitle: {
    color: colors.yellow,
    fontSize: 20,
    fontWeight: 'bold',
  },
  roundsContainer: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  roundItem: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.burgundyDark,
    padding: 20,
    paddingHorizontal: 10,

  },
  roundsList: {
    width: '100%',
  },

  modalText: {
    color: colors.yellow,
    fontSize: 20,
    fontWeight: 'bold',
  },
  modalButtonContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  modalButton: {
    width: '100%',
  },
});