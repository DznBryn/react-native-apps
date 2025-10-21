import React, { useState } from 'react'
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native'
import { backgroundTextStyle } from '../../utils/styles';


const TaskItem = ({ item, deleteTask }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  return <View style={styles.box}>
    <Text style={backgroundTextStyle}>TaskItem Container</Text>
    <Modal
      visible={isModalVisible}
      onRequestClose={() => setIsModalVisible(false)}
      transparent={true}
      animationType='slide'
    >
      <View style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <View style={{
          width: 300,
          height: 300,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'white',
        }}>
          <Pressable onPress={() => {
            deleteTask(item.id)
            setIsModalVisible(false)
          }}>
            <Text>Delete</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
    <Pressable
      android_ripple={{ color: '#ccc' }}
      style={({ pressed }) => ({
        ...styles.press,
        ...pressed && { opacity: 0.5 }

      })}
      onPress={() => setIsModalVisible(true)}>
      <Text>{item.text}</Text>
    </Pressable>
  </View>
}

const styles = StyleSheet.create({
  box: {
    width: '100%',
    height: 'auto',
    backgroundColor: 'orange',
    padding: 5,
  },
  press: {}
});

export default TaskItem