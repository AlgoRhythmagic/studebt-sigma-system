import React from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function Solutions() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image source={require('../../../assets/images/solution.png')} style={styles.logo} />
        <Text style={styles.headerText}>SOLUTIONS</Text>
      </View>

      {/* Question */}
      <Text style={styles.bold}>Question 1.</Text>
      <Text style={styles.paragraph}>
        If you have any insightful intakes or solutions, you can inform us below or give description
        or examples, thank you.
      </Text>

      {/* Input */}
      <Text style={styles.label}>Enter details</Text>
      <TextInput style={styles.textBox} multiline placeholder="Write here..." />

      {/* Upload + Send */}
      <TouchableOpacity style={styles.uploadButton}>
        <Text style={styles.uploadText}>Upload File</Text>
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
  bold: { fontWeight: '700', fontSize: 16, marginBottom: 10 },
  paragraph: { fontSize: 14, color: '#333', marginBottom: 20 },
  label: { color: 'blue', fontWeight: '600', marginBottom: 10 },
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
