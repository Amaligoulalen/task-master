import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const UserProfile = ({ user }) => (
  <View style={styles.container}>
    <Image source={{ uri: user.avatar }} style={styles.avatar} />
    <Text style={styles.name}>{user.name}</Text>
    <Text>ID: {user.userId}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { alignItems: 'center', padding: 20 },
  avatar: { width: 80, height: 80, borderRadius: 40, marginBottom: 10 },
  name: { fontWeight: 'bold', fontSize: 18 }
});

export default UserProfile;