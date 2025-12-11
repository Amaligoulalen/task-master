import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TasksScreen from '../screens/TasksScreen';
import TaskDetailsScreen from '../screens/TaskDetailsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const TasksStack = ({ user }) => (
  <Stack.Navigator>
    <Stack.Screen name="TasksList">
      {props => <TasksScreen {...props} user={user} />}
    </Stack.Screen>
    <Stack.Screen name="TaskDetails" component={TaskDetailsScreen} />
  </Stack.Navigator>
);

export default function AppNavigator({ user }) {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Tasks">
        {() => <TasksStack user={user} />}
      </Tab.Screen>
      <Tab.Screen name="Profile">
        {() => <ProfileScreen user={user} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}