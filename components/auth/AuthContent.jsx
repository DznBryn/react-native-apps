import React from 'react'
import { View, StyleSheet, Alert } from 'react-native'
import PrimaryButton from '../ui/PrimaryButton'
import colors from '../../utils/consts/colors'
import AuthForm from './AuthForm'
import { useNavigation } from '@react-navigation/native'

export default function AuthContent({ isLogin = false, onAuthSubmit }) {
  const navigation = useNavigation();
  function switchAuthMode() {
    if(isLogin) {
      navigation.navigate('Signup');
    } else {
      navigation.navigate('Login');
    }
  }
  function onSubmit(credentials) {
    let { email, password, confirmEmail, confirmPassword } = credentials;
    email = email.trim();
    password = password.trim();
    confirmEmail = confirmEmail.trim();
    confirmPassword = confirmPassword.trim();


    if (email === '' || password === '') {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (!email.includes('@')) {
      Alert.alert('Error', 'Please enter a valid email');
      return;
    }
    if (!isLogin && (confirmEmail !== email)) {
      Alert.alert('Error', 'Emails do not match');
      return;
    }
    if (password.length < 8) {
      Alert.alert('Error', 'Password must be at least 8 characters long');
      return;
    }
    if (!isLogin && (confirmPassword !== password)) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    onAuthSubmit({ email, password });
  }
  return <View style={styles.container}>
    <AuthForm isLogin={isLogin} onSubmit={onSubmit} />
    <View>
      <PrimaryButton
        onPress={switchAuthMode}
      >
        {isLogin ? 'Create new account' : 'Login'}
      </PrimaryButton>
    </View>
  </View>
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.mint,
  },
});