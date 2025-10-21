import React, { useState } from 'react'
import { View, TextInput, StyleSheet } from 'react-native'
import PrimaryButton from '../ui/PrimaryButton';
import colors from '../../utils/consts/colors';
import IconButton from '../expense/IconButton';
import { Ionicons } from '@expo/vector-icons';

export default function AuthForm({ onSubmit, isLogin = false }) {
  const [email, setEmail] = useState('');
  const [confirmEmail, setConfirmEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleOnChange = (type, value) => {
    switch (type) {
      case 'email':
        setEmail(value);
        break;
      case 'confirmEmail':
        setConfirmEmail(value);
        break;
      case 'password':
        setPassword(value);
        break;
      case 'confirmPassword':
        setConfirmPassword(value);
        break;
    }
  }
  const handleOnSubmit = () => {
    onSubmit({ email, password, confirmEmail, confirmPassword });
    setEmail('');
    setConfirmEmail('');
    setPassword('');
    setConfirmPassword('');
  }
  return <View style={styles.container}>
    <View style={styles.inputContainer}>
      <TextInput
        placeholder='Email'
        value={email}
        style={styles.input}
        onChangeText={(value) => handleOnChange('email', value)}
        keyboardType='email-address'
        autoCapitalize='none'
        autoCorrect={false}
        autoComplete='email'
        // autoFocus={true}
        returnKeyType='next'
        secureTextEntry={false}
      />
      {!isLogin && (
        <TextInput
          placeholder='Confirm Email'
          value={confirmEmail}
          style={styles.input}
          onChangeText={(value) => handleOnChange('confirmEmail', value)}
          keyboardType='email-address'
          autoCapitalize='none'
          autoCorrect={false}
          autoComplete='email'
          returnKeyType='next'
          secureTextEntry={false}
        />
      )}
      <TextInput
        placeholder='Password'
        value={password}
        style={styles.input}
        onChangeText={(value) => handleOnChange('password', value)}
        keyboardType='default'
        autoCapitalize='none'
        secureTextEntry={true}
      />
      {!isLogin && (
        <TextInput
          placeholder='Confirm Password'
          value={confirmPassword}
          style={styles.input}
          onChangeText={(value) => handleOnChange('confirmPassword', value)}
          keyboardType='default'
          autoCapitalize='none'
          secureTextEntry={true}
        />
      )}
      <View style={styles.buttonContainer}>
        <PrimaryButton
          onPress={handleOnSubmit}
          styling={styles.button}
          textStyling={styles.buttonText}
          icon={isLogin ? <Ionicons name="log-in" size={24} color={colors.white} /> : <Ionicons name="person-add" size={24} color={colors.white} />}
        >
          {isLogin ? ' Login' : ' Signup'}
        </PrimaryButton>
      </View>
    </View>
  </View>
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',

  },
  inputContainer: {
    width: '70%',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 150,
    padding: 20,
    borderRadius: 10,
    gap: 10,
  },
  input: {
    minWidth: 250,
    width: '100%',
    padding: 15,
    borderRadius: 5,
    elevation: 4,
    backgroundColor: colors.white,
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    shadowOpacity: 0.15,
  },
  buttonContainer: {
    width: '100%',
    height: 'auto',
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 0,
    borderWidth: 2,
    paddingHorizontal: 25,
    borderColor: colors.white,
  },
  buttonText: {
    color: colors.white,
    fontFamily: 'OpenSans-Bold',
    fontSize: 14,
  },
});
