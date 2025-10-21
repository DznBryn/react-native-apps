import React from 'react'
import { View, Text, StyleSheet, Pressable } from 'react-native'
import colors from '../../utils/consts/colors';
import { useNavigation } from '@react-navigation/native';
import SwipeableItem from './SwipeableItem';

export default function ExpenseItem({ expense }) {
  const navigation = useNavigation();
  const handleEdit = () => {
    navigation.navigate('Manage', {
      ...expense,
      date: new Date(expense.date).toISOString().split('T')[0],
      mode: 'edit',
    });
  };
  return (
    // <SwipeableItem
    //   rightActions={true}
    //   leftActions={false}
    //   onDelete={() => {}}
    //   onEdit={handleEdit}
    // >
      <Pressable android_ripple={{ color: '#ccc' }}
        style={({ pressed }) => ({
          ...styles.press,
          ...pressed && { ...styles.pressed }
        })}
        onPress={handleEdit}
        >
        <View style={styles.container}>
          <View style={styles.descriptionContainer}>
            <Text style={styles.date}>{new Date(expense.date).toISOString().split('T')[0]}</Text>
            <Text
              style={styles.description}
            >{expense.description}</Text>
          </View>
          <Text style={styles.amount}>${expense.amount}</Text>
        </View>
      </Pressable>
    // </SwipeableItem>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    paddingVertical: 20,
    borderRadius: 5,
    elevation: 4,
    backgroundColor: colors.white,
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 4,
    shadowOpacity: .1,
  },
  press: {
    backgroundColor: colors.white,
    width: '100%',
    flex: 1,
  },
  pressed: {
   opacity: 0.5,

  },
  descriptionContainer: {

    gap: 10,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  date: {
    alignSelf: 'flex-start',
    fontFamily: 'OpenSans-Bold',
    opacity: 1,
    color: colors.mintDark,
    textAlign: 'center',

    fontSize: 10,
    borderWidth: 1,
    borderColor: colors.mintDark,
    borderRadius: 50,
    padding: 5,
  },
  description: {
    margin: 5,
    marginVertical: 0,
    justifyContent: 'flex-start',
    fontFamily: 'OpenSans-Regular',
    opacity: 1,
    textAlign: 'left',
    fontSize: 16,
  },
  amount: {
    alignSelf: 'flex-end',
    fontFamily: 'OpenSans-Bold',
    opacity: 1,
  },
});
