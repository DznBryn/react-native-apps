import React, { useState } from 'react'
import { View, TextInput, Button, StyleSheet, Text } from 'react-native'
import { backgroundTextStyle } from '../../utils/styles';

const TaskInput = ({ setTasks }) => {
  const [task, setTask] = useState('');

  const handleAddTask = () => {
    setTasks((prevState) => [...prevState, { id: Date.now(), text: task }]);
    setTask('');
  };

  return <View
    style={{
      ...styles.box,
      gap: 10,
      justifyContent: 'flex-start',
      padding: 0,

      flex: 1,
    }}>
      <Text style={backgroundTextStyle}>TaskInput View Container</Text>
    <View
    style={{
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
    }}
    >
      <TextInput
        style={styles.input}
        placeholder='Add a task'
        value={task}
        onChangeText={setTask}
      />
      <View style={styles.buttonContainer}>
        <Button title='Add Task' onPress={handleAddTask} color='#ccc' />
      </View>
    </View>
  </View>
}
const red = '#f31282'
const styles = StyleSheet.create({
  box: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'green',
    flex: 1,
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#eee',
    padding: 10,
    borderRadius: 5,
    backgroundColor: '#eee',
  },
  buttonContainer: {},
});

export default TaskInput