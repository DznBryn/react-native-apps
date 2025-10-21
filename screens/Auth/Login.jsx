import React, { useContext } from 'react'
import { KeyboardAvoidingView, StyleSheet, Platform, Alert } from 'react-native'
import AuthContent from '../../components/auth/AuthContent'
import colors from '../../utils/consts/colors'
import { login } from '../../utils/http/http'
import { AuthContext } from '../../utils/context/auth/AuthContext'

export default function Login() {
  const {token, authenticate } = useContext(AuthContext);
  async function onSubmit(credentials) {
    console.log('onSubmit', credentials);
    try {
      const response = await login(credentials.email, credentials.password);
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
    <AuthContent isLogin={true} onAuthSubmit={onSubmit} />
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
