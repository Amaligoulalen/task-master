import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TaskDetailsScreen({ route }) {
  const { task } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{task.title}</Text>
      <Text>{task.description}</Text>
      <Text>ID de la tâche: {task.id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex:1, padding:20 }, title:{ fontSize:20, fontWeight:'bold' } });