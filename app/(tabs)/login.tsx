import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';

export default function LoginScreen() {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require('../../assets/images/logo.jpg')} style={styles.logo} />
      </View>

      <TextInput placeholder="Username" style={styles.input} />

      <View style={styles.passwordContainer}>
        <TextInput
          placeholder="Password"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
          style={[styles.input, { flex: 1 }]}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Text style={styles.toggle}>{showPassword ? 'Hide' : 'Show'}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.loginButton}>
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity>
        <Text style={styles.forgot}>Forgot Password?</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', alignItems: 'center', paddingTop: 50 },
  header: { marginBottom: 20 },
  logo: { width: 200, height: 200 },
  input: { width: '80%', borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginVertical: 10 },
  passwordContainer: { flexDirection: 'row', alignItems: 'center', width: '80%' },
  toggle: { marginLeft: 10, color: 'blue' },
  loginButton: { backgroundColor: 'blue', padding: 15, borderRadius: 8, width: '80%', alignItems: 'center', marginTop: 20 },
  loginText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  forgot: { marginTop: 10, color: 'blue' },
});
