import React from 'react';
import { FlatList } from 'react-native';
import TaskCard from '../components/TaskCard';

const sampleTasks = [
  { id: 1, title: 'Task 1', description: 'Description 1' },
  { id: 2, title: 'Task 2', description: 'Description 2' },
];

export default function TasksScreen({ navigation }) {
  const handlePress = (task) => navigation.navigate('TaskDetails', { task });

  return (
    <FlatList
      data={sampleTasks}
      keyExtractor={item => item.id.toString()}
      renderItem={({ item }) => <TaskCard task={item} onPress={handlePress} />}
    />
  );
}