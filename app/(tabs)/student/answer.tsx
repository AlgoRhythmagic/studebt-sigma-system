import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function Answer() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require('../../../assets/images/resWhite.png')} style={styles.logo} />
        <Text style={styles.headerText}>ANSWER</Text>
      </View>

      <Text style={styles.subject}>Subject</Text>
      <Text style={styles.questionTitle}>Question</Text>
      <Text style={styles.paragraph}>This is an example question paragraph...</Text>

      <View style={styles.line} />

      <Text style={styles.paragraph}>
        This is the same example passage repeated five times...
      </Text>

      <TouchableOpacity style={styles.downloadButton}>
        <Text style={styles.downloadText}>Download Answer</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'navy', padding: 15, borderRadius: 8, marginBottom: 20 },
  logo: { width: 40, height: 40, marginRight: 10 },
  headerText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  subject: { color: 'blue', fontSize: 16, marginBottom: 10 },
  questionTitle: { fontWeight: '700', fontSize: 16, marginBottom: 10 },
  paragraph: { fontSize: 14, marginBottom: 10 },
  line: { height: 1, backgroundColor: '#ccc', marginVertical: 10 },
  downloadButton: { backgroundColor: 'blue', padding: 15, borderRadius: 8, alignItems: 'center' },
  downloadText: { color: '#fff', fontWeight: '600' },
});
