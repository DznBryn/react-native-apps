import React, { useContext, useState } from 'react'
import { TextInput, View, StyleSheet, Text, Alert } from 'react-native'
import PrimaryButton from '../../components/ui/PrimaryButton'
import colors from '../../utils/consts/colors'
import Title from '../../components/game-guess/Title'
import Card from '../../components/game-guess/Card'
import StartGameContext from '../../utils/context/StartGameContext'


export default function StartGameScreen() {
  const { setScreen: onConfirm, setUserNumber } = useContext(StartGameContext);
  const [enteredNumber, setEnteredNumber] = useState('');
  const handleReset = () => {
    setEnteredNumber('')
  }

  const handleConfirm = () => {
    const chosenNumber = Number(enteredNumber);
    if (isNaN(chosenNumber) || chosenNumber <= 0 || chosenNumber > 99) {
      Alert.alert('Invalid number', 'Number has to be between 1 and 99.', [{ text: 'Okay', style: 'destructive', onPress: handleReset }]);
      return;
    }
    setUserNumber(chosenNumber);
    onConfirm('game');
  }

  return <View style={styles.container}>
    <View style={styles.titleContainer}>
      <Title>Guess My Number</Title>
    </View>
    <Card>
      <Text style={styles.inputTitle}>Enter a number</Text>
      <TextInput
        // placeholder='Enter a number'
        placeholderTextColor={"#ddb52f"}
        maxLength={2}
        keyboardType='number-pad'
        style={styles.input}
        value={enteredNumber}
        onChangeText={setEnteredNumber}
      />
      <View
        style={{
          flexDirection: 'row',
          gap: 15,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <PrimaryButton
          styling={styles.button}
          onPress={handleReset}
        >Reset</PrimaryButton>
        <PrimaryButton
          styling={styles.button}
          onPress={handleConfirm}
        >Confirm</PrimaryButton>
      </View>
    </Card>
  </View>
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
    paddingVertical: 20,
    gap: 30,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  titleContainer: {
    width: 'auto',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    width: 'auto',
    minWidth: 50,
    padding: 5,

    textAlign: 'center',
    color: colors.yellow,
    fontSize: 20,
    fontWeight: 'bold',
    borderBottomColor: colors.yellow,
    borderBottomWidth: 2,
  },
  button: {
    backgroundColor: colors.burgundy,
    paddingHorizontal: 40,
  },
  inputTitle: {
    color: colors.yellow,
    fontFamily: 'OpenSans-Bold',
    fontSize: 20,
  },
});
