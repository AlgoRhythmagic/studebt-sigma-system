import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function QuizScore() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText}>ASK QUESTION</Text>
      </View>

      <Text style={styles.scoreTitle}>Score</Text>
      <Text style={styles.scoreText}>Score: 6</Text>
      <Text style={styles.scoreText}>Total: 7</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff', alignItems: 'center' },
  header: { backgroundColor: 'navy', padding: 15, borderRadius: 8, marginBottom: 20 },
  headerText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  scoreTitle: { fontSize: 18, fontWeight: '700', marginBottom: 20 },
  scoreText: { fontSize: 16, marginBottom: 10 },
});
