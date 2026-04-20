import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';

export default function QuizQuestion() {
  const options = ['Phnom Penh', 'Battambong', 'Siem Reap', 'Koh Pich'];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require('../../../../assets/images/quesWhy.png')} style={styles.logo} />
        <Text style={styles.headerText}>QUIZ</Text>
      </View>

      <Text style={styles.question}>What is the capital of Cambodia?</Text>

      {options.map((opt, i) => (
        <TouchableOpacity key={i} style={styles.option}>
          <Text style={styles.optionText}>{opt}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff', alignItems: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'blue', padding: 15, borderRadius: 8, marginBottom: 20 },
  logo: { width: 40, height: 40, marginRight: 10 },
  headerText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  question: { fontSize: 18, fontWeight: '700', color: 'blue', marginBottom: 20, textAlign: 'center' },
  option: { backgroundColor: 'blue', padding: 15, borderRadius: 8, width: '80%', marginVertical: 10, alignItems: 'center' },
  optionText: { color: '#fff', fontWeight: '600' },
});

