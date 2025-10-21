import React, { useLayoutEffect, useState } from 'react'
import { View, StyleSheet, Text, TextInput, KeyboardAvoidingView, Platform, Alert } from 'react-native'
import IconButton from '../../components/expense/IconButton'
import colors from '../../utils/consts/colors'
import Button from '../../components/expense/Button'
import { ExpenseContext } from '../../utils/context/expense/Expense'
import { useContext } from 'react'

export default function Manage({ route, navigation }) {
  const { mode } = route.params;
  const { expenses, addExpense, removeExpense, updateExpense, setExpenses } = useContext(ExpenseContext);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    id: route.params.id,
    description: route.params.description,
    amount: route.params.amount || '',
    date: route.params?.date ? new Date(route.params.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
  });
  const [inputStyle, setInputStyle] = useState({});

  useLayoutEffect(() => {
    navigation.setOptions({
      title: mode === 'add' ? 'Add Expense' : 'Edit Expense',
    });
  }, [navigation, mode]);
  const deleteExpense = () => {
    removeExpense(route.params.id);
    navigation.goBack();
  }

  const saveExpense = () => {
    if (form.amount === '') {
      setError('Please enter an amount');
      setInputStyle({ borderColor: colors.danger });
      return;
    } 
    if (form.description === '') {
      setError('Please enter a description');
      setInputStyle({ borderColor: colors.danger });
      return;
    }

    if (isNaN(form.amount)) {
      setError('Please enter a valid amount');
      setInputStyle({ borderColor: colors.danger });
      return;
    }
    if (!form.date.match(/^\d{4}-\d{2}-\d{2}$/) || form.date === '') {
      setError('Please enter a valid date in the format YYYY-MM-DD');
      setInputStyle({ borderColor: colors.danger });
      return;
    }
    if (mode === 'add') {
      addExpense({
        description: form.description,
        amount: Number(form.amount),
        date: new Date(form.date),
      });
    }

    if (mode === 'edit') {
      updateExpense(route.params.id, {
        description: form.description,
        amount: Number(form.amount),
        date: new Date(form.date),
      });

      console.log(form);
    }
    navigation.goBack();
  }
  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <Text style={styles.title}>Your Expense</Text>
      <View style={styles.formContainer}>
        <View style={styles.wrapper}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Amount</Text>
            <TextInput style={{ ...styles.input, ...inputStyle }}
              keyboardType='decimal-pad'
              value={(String(form.amount))}
              placeholder='0.00'
              onChangeText={(text) => setForm({ ...form, amount: text })} />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Date</Text>
            <TextInput style={{ ...styles.input, ...inputStyle }}
              value={form.date}
              placeholder='YYYY-MM-DD'
              keyboardType='default'
              onChangeText={(text) => setForm({ ...form, date: text })} />
          </View>
        </View>
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Description</Text>
          <TextInput style={{ ...styles.input, ...inputStyle }}
            value={form.description}
            placeholder='Description'
            multiline={true}
            numberOfLines={4}
            onChangeText={(text) => setForm({ ...form, description: text })} />
        </View>
        {error && <Text style={styles.errorText}>{error}</Text>}
      </View>
      <View style={styles.iconButtonContainer}>
        <View style={styles.buttonContainer}>
          <Button onPress={() => navigation.goBack()}
            style={{ ...styles.button, backgroundColor: colors.danger }}>
            <Text style={styles.buttonText}>Cancel</Text>
          </Button>
          <Button onPress={saveExpense}
            style={styles.button}>
            <Text style={styles.buttonText}>{mode === 'add' ? 'Add' : 'Update'}</Text>
          </Button>
        </View>
        {mode === 'edit' && <IconButton icon="trash" size={24} color={colors.danger} onPress={deleteExpense} style={styles.iconButton} />}
      </View>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 30,
    paddingVertical: 0,
    paddingTop: 20,
    gap: 30,
  },
  iconButtonContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 20,
  },
  iconButton: {
    alignSelf: 'flex-end',
  },
  button: {
    backgroundColor: colors.success,
  },
  buttonText: {
    color: colors.white,
    fontFamily: 'OpenSans-Regular',
    fontSize: 14,
  },
  inputContainer: {
    flex: 1,
    gap: 10,
  },
  label: {
    fontFamily: 'OpenSans-Regular',
    fontSize: 14,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    minHeight: 40,
    borderRadius: 5,
    width: '100%',
  },
  formContainer: {
    minHeight: 250,
    gap: 10,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  title: {
    fontFamily: 'OpenSans-Bold',
    fontSize: 24,
    color: colors.black,
    textAlign: 'center',
  },
  errorText: {
    color: colors.danger,
    fontFamily: 'OpenSans-Regular',
    fontSize: 12,
    textAlign: 'center',
  },
});
