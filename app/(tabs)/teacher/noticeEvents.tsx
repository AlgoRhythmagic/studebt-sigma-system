import React from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function NoticeEvents() {
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Image source={require('../../../assets/images/resWhite.png')} style={styles.logo} />
        <Text style={styles.headerText}>NOTICE AND EVENTS</Text>
      </View>

      <Text style={styles.label}>Enter detail</Text>
      <TextInput style={styles.textBox} multiline placeholder="Write here..." />

      <TouchableOpacity style={styles.uploadButton}>
        <Text style={styles.uploadText}>Upload Image</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.sendButton}>
        <Text style={styles.sendText}>Send</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'blue',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  logo: { width: 40, height: 40, marginRight: 10 },
  headerText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 10 },
  textBox: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    minHeight: 100,
    marginBottom: 20,
  },
  uploadButton: {
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 10,
    width: '40%',
  },
  uploadText: { color: '#fff', fontWeight: '600' },
  sendButton: {
    backgroundColor: 'blue',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  sendText: { color: '#fff', fontWeight: '600' },
});
