import React from 'react'
import { Modal, View } from 'react-native'
import { StyleSheet } from 'react-native'

export default function BaseModal({ children, visible, onRequestClose }) {
    return (
      <Modal visible={visible} 
      onRequestClose={onRequestClose}
      transparent={true}
      animationType='slide'
      >
        <View style={styles.modal}>
          {children}
        </View>
      </Modal>
    )
}

const styles = StyleSheet.create({
  modal: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
});
