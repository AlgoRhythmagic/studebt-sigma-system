import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function ResultScreen() {
  const router = useRouter();

  const terminals = [
    { name: 'First Terminal', term: 'First', date: '12/12/21' },
    { name: 'Second Terminal', term: 'Second', date: '15/12/21' },
  ];

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Image source={require('../../../assets/images/result.png')} style={styles.logo} />
        <Text style={styles.headerText}>RESULT</Text>
      </View>

      {terminals.map((t, i) => (
        <View key={i} style={styles.terminalContainer}>
          <View style={styles.blueLine} />
          <Text style={styles.terminalTitle}>{t.name}</Text>
          <View style={styles.grayBox} />
          <TouchableOpacity
            style={styles.viewLink}
            onPress={() => router.push({ pathname: '/resultDetails', params: { term: t.term, date: t.date } })}
          >
            <Text style={styles.viewText}>View</Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'navy', padding: 15, borderRadius: 8, marginBottom: 20 },
  logo: { width: 40, height: 40, marginRight: 10 },
  headerText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  terminalContainer: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, marginBottom: 20, padding: 10 },
  blueLine: { height: 4, backgroundColor: 'blue', borderRadius: 2, marginBottom: 10 },
  terminalTitle: { color: 'blue', fontSize: 16, fontWeight: '700', marginBottom: 10 },
  grayBox: { height: 100, backgroundColor: '#ddd', marginBottom: 10 },
  viewLink: { alignSelf: 'flex-end' },
  viewText: { color: 'blue', fontWeight: '600' },
});
