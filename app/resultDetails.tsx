import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function ResultDetails() {
  const router = useRouter();
  const { term = 'Unknown', date = 'N/A' } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image source={require('../assets/images/result.png')} style={styles.logo} />
        <Text style={styles.headerText}>RESULT</Text>
      </View>

      {/* Baby blue line under header */}
      <View style={styles.subHeader}>
        <Text style={styles.subText}><Text style={styles.bold}>Term</Text>: {term}</Text>
        <Text style={styles.subText}><Text style={styles.bold}>Date</Text>: {date}</Text>
      </View>

      {/* Description */}
      <Text style={styles.sectionTitle}>Description</Text>
      <Text style={styles.paragraph}>
        Shall we complete the schedule now or shall we write the passages and test ourselves the next day...?
      </Text>

      {/* Huge gray box */}
      <View style={styles.grayBox} />

      {/* Download button */}
      <TouchableOpacity style={styles.downloadButton}>
        <Text style={styles.downloadText}>Download Your Result</Text>
      </TouchableOpacity>

      {/* Back button */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>← Back to Results</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'navy', padding: 15, borderRadius: 8, marginBottom: 10 },
  logo: { width: 40, height: 40, marginRight: 10 },
  headerText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  subHeader: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#ADD8E6', padding: 10, borderRadius: 6, marginBottom: 20 },
  subText: { fontSize: 14, color: '#333' },
  bold: { fontWeight: '700' },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 10 },
  paragraph: { fontSize: 14, color: '#333', marginBottom: 20 },
  grayBox: { height: 200, backgroundColor: '#ddd', marginBottom: 20 },
  downloadButton: { backgroundColor: 'blue', padding: 15, borderRadius: 8, alignItems: 'center', marginBottom: 10 },
  downloadText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  backButton: { alignItems: 'center', marginTop: 10 },
  backText: { color: 'blue', fontSize: 14, fontWeight: '600' },
});
