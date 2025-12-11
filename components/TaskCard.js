import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const TaskCard = ({ task, onPress }) => (
  <View style={styles.card}>
    <Text style={styles.title}>{task.title}</Text>
    <Text>{task.description}</Text>
    <Button title="Voir détails" onPress={() => onPress(task)} />
  </View>
);

const styles = StyleSheet.create({
  card: { padding: 15, margin: 10, borderWidth: 1, borderRadius: 8 },
  title: { fontWeight: 'bold', marginBottom: 5 }
});

export default TaskCard;