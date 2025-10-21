import React from 'react'
import { View, Text, StyleSheet  } from 'react-native'
import ExpenseOutput from '../../components/expense/ExpenseOutput'
import { ExpenseContext } from '../../utils/context/expense/Expense'
import { useContext } from 'react'
import LoadingOverlay from '../../components/ui/LoadingOverlay'

export default function Expenses() {
  const { expenses, loading } = useContext(ExpenseContext);

  if (loading) {
    return <LoadingOverlay />
  }
  return (
    <View style={styles.container}>
      <ExpenseOutput expenses={expenses}  periodName="Total" />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
