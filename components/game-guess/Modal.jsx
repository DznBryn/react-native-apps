import React from 'react'
import { Modal as BaseModal, View, Text, StyleSheet } from 'react-native'
import colors from '../../utils/consts/colors';

export default function Modal({ visible, children, onRequestClose }) {
  return <BaseModal 
    visible={visible}
    transparent={true}
    style={styles.modal}
    animationType='slide'
    onRequestClose={onRequestClose}
  >
    <View style={styles.modalContainer}>
      <View style={styles.modalContent}>
        {children}
      </View>
    </View>
  </BaseModal>
}

const styles = StyleSheet.create({
  modal: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '100%',
    flex: 1,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(90, 5, 48, 0.5)',
  },
  modalContent: {
    width: '80%',
    minHeight: 200,
    backgroundColor: colors.burgundyDark,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    padding: 20,
  },
});
