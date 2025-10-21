import { View, StyleSheet } from 'react-native'
import Title from '../../components/game-guess/Title'
import PrimaryButton from '../../components/ui/PrimaryButton'
import colors from '../../utils/consts/colors'
import { useContext } from 'react';
import StartGameContext from '../../utils/context/StartGameContext';

export default function GameOverScreen() {
  const { setScreen: onStartGame } = useContext(StartGameContext);
  return (
    <View style={styles.container}>
      <Title
        style={{
          backgroundColor: colors.burgundyDark,
        }}
      >Game Over</Title>
      <PrimaryButton styling={styles.button} onPress={() => {
        onStartGame('startGame');
      }}>Play Again</PrimaryButton>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    width: '100%',
  },
});