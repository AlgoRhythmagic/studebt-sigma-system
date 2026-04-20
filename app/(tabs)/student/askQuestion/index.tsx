import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function AskQuestionStart() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require('../../../../assets/images/resWhite.png')} style={styles.logo} />
        <Text style={styles.headerText}>ASK QUESTION</Text>
      </View>

      <Text style={styles.title}>Start Quiz</Text>
      <Image source={require('../../../../assets/images/question.png')} style={styles.quizImage} />

      <TouchableOpacity style={styles.startButton} onPress={() => router.push('/askQuestion/question')}>
        <Text style={styles.startText}>Start</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'navy', padding: 15, borderRadius: 8, marginBottom: 20 },
  logo: { width: 40, height: 40, marginRight: 10 },
  headerText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  title: { fontSize: 18, marginBottom: 20 },
  quizImage: { width: 200, height: 200, alignSelf: 'center', marginBottom: 20 },
  startButton: { backgroundColor: 'blue', padding: 15, borderRadius: 8, alignItems: 'center' },
  startText: { color: '#fff', fontWeight: '600' },
});
