import React from 'react'
import { View, Text, Image, Button, StyleSheet, Pressable } from 'react-native'
import { useNavigation } from '@react-navigation/native'

export default function PlaceItem({ item }) {
  const navigation = useNavigation();
    return <View style={styles.container}>
        <Pressable android_ripple={{ color: '#ccc' }} style={({ pressed }) => pressed && styles.buttonPressed} onPress={() => navigation.navigate('Details', item)}>
          <Image source={{ uri: item.imageUri }} />
          <View>
            <Text>{item.title}</Text>
            <Text>{item.address}</Text>
          </View>
        </Pressable>
    </View>
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonPressed: {
        opacity: 0.5,
    },
});