import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';

export default function QuizContainer() {
  const options = ['Phnom Penh', 'Battambong', 'Siem Reap', 'Koh Pich'];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require('../../../../assets/images/quesWhy.png')} style={styles.logo} />
        <Text style={styles.headerText}>QUIZ</Text>
        </View>

      <View style={styles.quizBox}>
        <View style={styles.blueLine} />
        <Text style={styles.question}>What is the capital of Cambodia?</Text>

        {options.map((opt, i) => (
          <TouchableOpacity key={i} style={styles.option}>
            <Text style={styles.optionText}>{opt}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Example: multiple containers */}
      {[1,2,3,4].map((n) => (
        <View key={n} style={styles.quizBox}>
          <View style={styles.blueLine} />
          <Text style={styles.question}>Example Question {n}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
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
  quizBox: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 15, marginBottom: 20 },
  blueLine: { height: 4, backgroundColor: 'blue', borderRadius: 2, marginBottom: 10 },
  question: { color: 'blue', fontSize: 16, fontWeight: '700', marginBottom: 10 },
  option: { borderWidth: 1, borderColor: 'blue', padding: 15, borderRadius: 8, marginVertical: 5 },
  optionText: { color: 'blue', fontWeight: '600' },
});
