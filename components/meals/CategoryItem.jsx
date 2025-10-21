import React from 'react'
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import colors from '../../utils/consts/colors'

export default function CategoryItem({ item }) {
  const navigation = useNavigation();
  return <View style={{ ...styles.container }}>
    <Pressable android_ripple={{ color: '#ccc' }}
      style={({ pressed }) => ({ ...styles.button(item), ...pressed && { opacity: 0.5 } })}
      onPress={() => navigation.navigate('Meals', item)}
    >
      <View style={styles.innerContainer}>
        <Text style={styles.buttonTitle}>{item.title}</Text>
      </View>
    </Pressable>
  </View>
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: 150,
    borderRadius: 10,
    margin: 16,
    overflow: Platform.select({ ios: 'visible', android: 'hidden' }),
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    backgroundColor: 'white',
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    shadowOpacity: .15,
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: (item) => ({
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    backgroundColor: item.color,
  }),
  buttonTitle: {
    fontSize: 16,
    fontFamily: 'OpenSans-Bold',
    color: colors.black,
    opacity: 0.8,
  },
});
