import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function StudentProfile() {
  return (
    <View style={styles.container}>

      <View style={styles.halfCircle} />

      <View style={styles.pfpContainer}>
        <Image source={require('../../../assets/images/student.jpg')} style={styles.pfp} />
      </View>

      <Text style={styles.infoBlue}>ID: <Text style={styles.infoBlack}>587713</Text></Text>
      <Text style={styles.infoBlue}>Full Name: <Text style={styles.infoBlack}>James Adderson</Text></Text>
      <Text style={styles.infoBlue}>Grade: <Text style={styles.infoBlack}>67 'A'</Text></Text>
      <Text style={styles.infoBlue}>Roll No: <Text style={styles.infoBlack}>13</Text></Text>
      <Text style={styles.infoBlue}>Address: <Text style={styles.infoBlack}>Phnom Penh</Text></Text>
      <Text style={styles.infoBlue}>Guardian's Name: <Text style={styles.infoBlack}>Rose Lavender</Text></Text>
      <Text style={styles.infoBlue}>Guardian Contact: <Text style={styles.infoBlack}>855+ 675 858</Text></Text>

      <TouchableOpacity style={styles.editButton}>
        <Text style={styles.editText}>Request Edit</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', alignItems: 'center', paddingTop: 50 },
  halfCircle: { width: '100%', height: 150, backgroundColor: 'black', borderBottomLeftRadius: 150, borderBottomRightRadius: 150, position: 'absolute', top: 0 },
  pfpContainer: { borderWidth: 2, borderColor: 'black', borderRadius: 80, padding: 10, backgroundColor: '#fff', marginBottom: 20 },
  pfp: { width: 100, height: 100, borderRadius: 50 },
  infoBlue: { color: 'blue', fontWeight: '700', marginVertical: 5 },
  infoBlack: { color: 'black', fontWeight: '400' },
  editButton: { backgroundColor: 'blue', padding: 15, borderRadius: 8, marginTop: 20 },
  editText: { color: '#fff', fontWeight: '600' },
});
