import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const LoginScreen = ({ setUser }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigation = useNavigation();

  const handleLogin = () => {
    // Simulation des identifiants
    if(email === 'admin@test.com' && password === '1234') {
      const user = { userId: 101, name: 'Admin', role: 'Admin', avatar: 'https://www.google.com/url?sa=t&source=web&rct=j&url=https%3A%2F%2Fpngtree.com%2Ffree-png-vectors%2Favatar&ved=0CBUQjRxqFwoTCMiWg6CwtZEDFQAAAAAdAAAAABAI&opi=89978449' };
      setUser(user);
      navigation.replace('Tasks/TasksList', { user: user });
    } else {
      Alert.alert('Erreur', 'Identifiants incorrects');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} />
      <TextInput placeholder="Mot de passe" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />
      <Button title="Connexion" onPress={handleLogin} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex:1, justifyContent: 'center', padding: 20 },
  input: { borderWidth: 1, marginBottom: 10, padding: 10, borderRadius: 5 }
});

export default LoginScreen;