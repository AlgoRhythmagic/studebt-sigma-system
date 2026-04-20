import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet } from 'react-native';

export default function AddAccountScreen() {
  const [photo, setPhoto] = useState(null);

  const handleAddPhoto = () => {
    console.log('Add photo clicked');
  };

  return (
    <View style={styles.container}>
      <View style={styles.photoContainer}>
        <View style={styles.circle}>
          {photo ? (
            <Image source={{ uri: photo }} style={styles.photo} />
          ) : (
            <Text style={styles.placeholder}>+</Text>
          )}
        </View>
        <TouchableOpacity style={styles.addButton} onPress={handleAddPhoto}>
          <Text style={styles.addButtonText}>Add Photo</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Full Name</Text>
        <TextInput style={styles.input} placeholder="Enter something..." />

        <Text style={styles.label}>Email</Text>
        <TextInput style={styles.input} placeholder="Enter something..." keyboardType="email-address" />

        <Text style={styles.label}>Class</Text>
        <TextInput style={styles.input} placeholder="Enter something..." />

        <Text style={styles.label}>Section</Text>
        <TextInput style={styles.input} placeholder="Enter something..." />

        <Text style={styles.label}>Roll No.</Text>
        <TextInput style={styles.input} placeholder="Enter something..." keyboardType="numeric" />

        {/* <Text style={styles.label}>Email (again)</Text>
        <TextInput style={styles.input} placeholder="Enter something..." keyboardType="email-address" /> */}
      </View>

      <TouchableOpacity style={styles.submitButton}>
        <Text style={styles.submitText}>Add to Contact</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20, alignItems: 'center' },
  photoContainer: { alignItems: 'center', marginBottom: 20 },
  circle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#007BFF',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0f0f0',
  },
  photo: { width: 120, height: 120, borderRadius: 60 },
  placeholder: { fontSize: 40, color: '#007BFF' },
  addButton: { marginTop: 10 },
  addButtonText: { color: '#007BFF', fontWeight: '600' },
  form: { width: '100%', marginTop: 20 },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 5 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
  submitButton: {
    backgroundColor: '#007BFF',
    padding: 15,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginTop: 20,
  },
  submitText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
