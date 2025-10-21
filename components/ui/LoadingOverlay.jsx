import React from 'react'
import { ActivityIndicator, StyleSheet, View } from 'react-native'
import colors from '../../utils/consts/colors'

export default function LoadingOverlay() {
  return <View style={{...styles.container}}>
    <ActivityIndicator
      size={'large'}
      color={colors.mint}
    />
  </View>
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
})