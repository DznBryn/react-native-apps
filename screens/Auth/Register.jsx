import React, { useContext } from 'react'
import { KeyboardAvoidingView, Platform, StyleSheet, Alert } from 'react-native'
import AuthContent from '../../components/auth/AuthContent'
import colors from '../../utils/consts/colors'
import { createUser } from '../../utils/http/http'
import { AuthContext } from '../../utils/context/auth/AuthContext'

export default function Register() {
  const { token, authenticate } = useContext(AuthContext);
  async function onSubmit(credentials) {
    console.log('onSubmit', credentials);
    
    try {
      const response = await createUser(credentials.email, credentials.password);
      console.log('response', response);
      authenticate(response.idToken);
      console.log('token', token);
    } catch (error) {
      Alert.alert('Authentication failed', error.message);
      console.log('error', error);
    }
  }
  return <KeyboardAvoidingView
    style={styles.container}
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
    <AuthContent isLogin={false} onAuthSubmit={onSubmit} />
  </KeyboardAvoidingView>
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.mint,
  },
});