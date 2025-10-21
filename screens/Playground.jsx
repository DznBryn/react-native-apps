
import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  KeyboardAvoidingView,
  Platform,
  FlatList,
  useWindowDimensions,
} from 'react-native';
import TaskInput from '../components/playground/TaskInput';
import TaskItem from '../components/playground/TaskItem';
import { backgroundTextStyle } from '../utils/styles';
import { SafeAreaView } from 'react-native-safe-area-context';

export function Playground() {
  const [tasks, setTasks] = useState([
    { id: Date.now(), text: 'Some item is here' },
  ]);
  const Dimensions = useWindowDimensions();
  const deleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  // get the dimensions of the screen
  const dimensions = Dimensions;
  console.log(dimensions);

  
  return <SafeAreaView style={styles.container}>
    <KeyboardAvoidingView
      style={{
        width: '100%',
        flex: 1,
        backgroundColor: 'blue',
        alignItems: 'center',
      }}
      behavior={Platform.OS === 'ios' ? 'height' : 'height'}>
      <Text style={backgroundTextStyle}>
        KeyboardAvoidingView Container
      </Text>
      <View
        style={{
          ...styles.box,
          width: '100%',
          height: 'auto',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          flex: 5,
          backgroundColor: 'magenta',
        }}>
        <Text style={[backgroundTextStyle, { alignSelf: 'center', }]}>
          View Container
        </Text>
        <Text style={styles.text}>Tasks</Text>
        <FlatList
          style={{
            width: '100%',
            flex: 1,
            backgroundColor: 'purple',
          }}
          contentContainerStyle={{}}
          ListHeaderComponent={() => (
            <Text style={[backgroundTextStyle, { alignSelf: 'center' }]}>
              FlatList Container
            </Text>
          )}
          renderItem={({ item }) => (
            <TaskItem item={item} deleteTask={deleteTask} />
          )}
          keyExtractor={(item) => item.id.toString()}
          alwaysBounceVertical={false}
          showsVerticalScrollIndicator={false}
          data={tasks}
        />
      </View>
      <TaskInput setTasks={setTasks} />
    </KeyboardAvoidingView>
  </SafeAreaView>;
}

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
    padding: 20,
    backgroundColor: 'red',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  box: {
    width: 'auto',
    height: 'auto',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    gap: 10,
  },
  text: {
    color: 'black',
    fontSize: 20,
    fontWeight: 'bold',
    padding: 5,
  },
  image: {
    width: 100,
    height: 100,
  },
});
