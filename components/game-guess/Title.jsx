import { StyleSheet, Text, View } from 'react-native'
import colors from '../../utils/consts/colors'

export default function Title({ children, style }) {
  return (
    <View>
      <Text style={{ ...styles.title, ...style }}>{children}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontFamily: 'OpenSans-Bold',
    color: colors.yellow,
    textAlign: 'center',
    padding: 10,
    paddingHorizontal: 40,
    borderWidth: 2,
    borderColor: colors.yellow,
    borderRadius: 0,
    overflow: 'hidden',
  },
});