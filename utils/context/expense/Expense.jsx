import { createContext, useContext, useEffect, useReducer, useState, } from "react";
import { deleteExpense, fetchExpenses, storeExpense, updateExpense as updateExpenseHttp } from "../../http/http";
import { AuthContext } from "../auth/AuthContext";

export const ExpenseContext = createContext({
  expenses: [],
  loading: false,
  addExpense: (expense) => { },
  removeExpense: (id) => { },
  updateExpense: (id, expense) => { },
  setExpenses: (expenses) => { },
  isLoading: (status) => { }
});

function expenseReducer(state, action) {
  let expenses = [...state];
  switch (action.type) {
    case 'ADD':
      expenses = [...expenses, action.payload].sort((a, b) => new Date(b.date) - new Date(a.date));
      return expenses;
    case 'REMOVE':
      expenses = expenses.filter((expense) => expense.id !== action.payload);
      return expenses;
    case 'UPDATE':
      console.log("UPDATING", action.payload);
      expenses = action.payload;
      return expenses;
    case 'SET':
      const formattedExpenses = action.payload.sort((a, b) => new Date(b.date) - new Date(a.date));
      expenses = formattedExpenses;
      return expenses;
    default:
      return expenses;
  }
}


export default function ExpenseContextProvider({ children }) {
  const [expenses, dispatch] = useReducer(expenseReducer, []);
  const [loading, isLoading] = useState(false);

  const { token } = useContext(AuthContext);
  const addExpense = async (expense) => {
    isLoading(true);
    try {
      const data = await storeExpense(expense, token);
      console.log("ADDED RESPONSE", data);
      const newExpense = { id: data.name, description: expense.description, amount: expense.amount, date: expense.date };
      dispatch({ type: 'ADD', payload: newExpense });
      isLoading(false);
      return expenses;
    } catch (error) {
      console.log(error);
      isLoading(false);
      return expenses;
    };
  };
  const removeExpense = async (id) => {
    isLoading(true);
    try {
      const data = await deleteExpense(id, token);
      console.log("DELETED RESPONSE", data);
      dispatch({ type: 'REMOVE', payload: id });
      isLoading(false);
      return expenses;
    } catch (error) {
      console.log(error);
      isLoading(false);
      return expenses;
    };
  };
  const updateExpense = async (id, updatedExpense) => {
    isLoading(true);
    try {
      const data = await updateExpenseHttp(id, updatedExpense, token);
      console.log("UPDATED RESPONSE", data);
      const updatedExpenses = expenses.map((expense) => expense.id === id ? { id: id, description: updatedExpense.description, amount: updatedExpense.amount, date: updatedExpense.date } : expense);
      console.log("UPDATED EXPENSES", updatedExpenses);
      const sortedExpenses = updatedExpenses.sort((a, b) => new Date(b.date) - new Date(a.date));
      dispatch({ type: 'UPDATE', payload: sortedExpenses });
      isLoading(false);
      return updatedExpenses;
    } catch (error) {
      console.log(error);
      const sortedExpenses = expenses.sort((a, b) => new Date(b.date) - new Date(a.date));
      dispatch({ type: 'UPDATE', payload: sortedExpenses });
      isLoading(false);
      return sortedExpenses;
    };
  };
  const setExpenses = (expenses) => {
    dispatch({ type: 'SET', payload: expenses });
  };
  useEffect(() => {
    console.log('fetching expenses');
    isLoading(true);
    if (token !== '') {
      fetchExpenses(token).then((expenses) => {
        setExpenses(expenses?.length > 0 ? expenses : []);
        isLoading(false);
      }).catch((error) => {
        console.log(error);
        isLoading(false);
      });
    }
  }, [token]);
  return <ExpenseContext.Provider
    value={{ expenses, loading, addExpense, removeExpense, updateExpense, setExpenses, isLoading }}>
    {children}
  </ExpenseContext.Provider>;
}