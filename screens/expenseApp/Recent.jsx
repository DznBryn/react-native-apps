import React, { useState, useEffect } from 'react'
import { View, Text, StyleSheet } from 'react-native'
import ExpenseOutput from '../../components/expense/ExpenseOutput'
import { ExpenseContext } from '../../utils/context/expense/Expense'
import { useContext } from 'react'
import LoadingOverlay from '../../components/ui/LoadingOverlay'

export default function Recent() {
  const { expenses, loading } = useContext(ExpenseContext);
  const [recentExpenses, setRecentExpenses] = useState([]);
  useEffect(() => {
    setRecentExpenses(expenses?.filter(
      expense => new Date(expense.date) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    ));
  }, [expenses]);

  if(loading){
    return <LoadingOverlay />
  }
  return (
    <View style={styles.container}>
      <ExpenseOutput expenses={recentExpenses} periodName="Last 7 days" />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});