import React from 'react'
import { View, Text, StyleSheet, FlatList } from 'react-native'
import ExpenseItem from './ExpenseItem'
import colors from '../../utils/consts/colors'

export default function ExpenseOutput({ expenses = [], periodName }) {
  const expensesSum = expenses.reduce((sum, expense) => sum + expense.amount, 0)

  return (
    <View style={styles.container}>
      <View style={styles.expenseContainer}>
        <Text style={styles.expenseContainerText}>{periodName}</Text>
        <Text style={styles.expenseContainerText}>${expensesSum.toFixed(2)}</Text>
      </View> 
      <FlatList
        data={expenses}
        style={styles.flatList}
        renderItem={({ item }) => <ExpenseItem expense={item} />}
        keyExtractor={(item) => item.id}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    paddingVertical: 0,

  },
  expenseContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.mint,
    padding: 15,
  },
  expenseContainerText: {
    fontSize: 16,
    fontFamily: 'OpenSans-Bold',
    color: colors.mintDark,
    opacity: 1,
  },
  flatList: {
    flex: 1,
    gap: 10,
  },
});
