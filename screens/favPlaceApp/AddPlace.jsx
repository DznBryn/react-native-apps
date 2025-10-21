import React from 'react'
import { View, StyleSheet } from 'react-native'
import PlaceForm from '../../components/places/PlaceForm'
import colors from '../../utils/consts/colors'

export default function AddPlace() {
    return <View style={styles.container}>
      <PlaceForm />
    </View>
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});