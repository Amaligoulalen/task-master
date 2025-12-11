import React from 'react';
import { View } from 'react-native';
import UserProfile from '../components/UserProfile';

export default function ProfileScreen({ user }) {
  return (
    <View>
      <UserProfile user={user} />
    </View>
  );
}