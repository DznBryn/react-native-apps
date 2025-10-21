import React, { useState } from 'react'
import { View, Text, ScrollView, TextInput, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context';
import ImagePicker from './ImagePicker';
import Location from './Location';

export default function PlaceForm() {
  const [title, setTitle] = useState('');
  return <SafeAreaView style={{
    width: '100%',
    flex: 1,
  }}>
    <ScrollView
      style={{
        width: '100%',
        flex: 1,
      }}
    >
      <View style={styles.container}>
        <TextInput
          placeholder='Place Name'
          value={title}
          onChangeText={setTitle}
          style={styles.input}
        />
      </View>
      <View style={styles.imagePickerContainer}>
        <ImagePicker />
      </View>
      <View style={styles.locationContainer}>
        <Location />
      </View>
    </ScrollView>
  </SafeAreaView>
}

const styles = StyleSheet.create({
  container: {
    width:'100%',
    padding: 10,
    paddingHorizontal: 20,
    gap: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    width: '100%',
  },
  imagePickerContainer: {
    width: '100%',
  },
  locationContainer: {
    width: '100%',
  },
});