import React from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

const TaskItem = ({ title, completed, onToggle }) => (
  <View style={styles.container}>
    <Text>{title}</Text>
    <Switch value={completed} onValueChange={onToggle} />
  </View>
);

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'space-between', padding: 10 }
});

export default TaskItem;