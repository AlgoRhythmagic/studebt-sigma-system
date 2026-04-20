import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function QuizQuestion() {
  const router = useRouter();

  const options = ['Option A', 'Option B', 'Option C', 'Option D'];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>ASK QUESTION</Text>
      </View>

      <Text style={styles.question}>This is a random quiz question example? Pick your answer</Text>

      {options.map((opt, i) => (
        <TouchableOpacity key={i} style={styles.option} onPress={() => router.push('/askQuestion/score')}>
          <Text style={styles.optionText}>{opt}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff', alignItems: 'center' },
  header: { backgroundColor: 'navy', padding: 15, borderRadius: 8, marginBottom: 20 },
  headerText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  question: { fontSize: 16, marginBottom: 20, textAlign: 'center' },
  option: { borderWidth: 1, borderColor: 'blue', padding: 15, borderRadius: 8, width: '80%', marginVertical: 10, alignItems: 'center' },
  optionText: { color: 'navy', fontWeight: '600' },
});
