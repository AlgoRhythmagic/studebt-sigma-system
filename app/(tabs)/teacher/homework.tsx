import React, { useState } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function HomeworkScreen() {
  const [homework, setHomework] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Image source={require('../../../assets/images/HWhite.png')} style={styles.logo} />
        <Text style={styles.headerText}>Homework</Text>
      </View>

      <View style={styles.passage}>
        <Text style={styles.boldTitle}>The standard homework passage.</Text>
        <Text style={styles.paragraph}>
          The homework should test the student's knowledge and studies of what they had learned. 
          The teacher shall be on a mission to task the student and test them, score accordingly...
        </Text>
      </View>

      <Text style={styles.subjectLabel}>Subject</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Add Homework</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter homework..."
          value={homework}
          onChangeText={setHomework}
        />
      </View>

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitText}>Submit</Text>
      </TouchableOpacity>

      {submitted && <Text style={styles.success}>File is uploaded successfully.</Text>}

      <View style={styles.footer}>
        <Text style={styles.footerText}>Subject</Text>
        <Text style={styles.footerText}>Subject</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'navy',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  logo: { width: 40, height: 40, marginRight: 10 },
  headerText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  passage: { marginBottom: 20 },
  boldTitle: { fontSize: 14, fontWeight: '700', marginBottom: 5 },
  paragraph: { fontSize: 14, color: '#333', lineHeight: 20 },
  subjectLabel: { color: 'blue', fontSize: 16, fontWeight: '600', marginBottom: 10 },
  form: { marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 5 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
  },
  submitButton: {
    backgroundColor: 'blue',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  submitText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  success: { color: 'blue', fontSize: 14, marginBottom: 20 },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'navy',
    padding: 15,
    borderRadius: 8,
    marginTop: 'auto',
  },
  footerText: { color: '#fff', fontSize: 14, fontWeight: '600' },
});
