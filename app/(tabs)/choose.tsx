import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function ChooseScreen({ navigation }) {
  const options = [
    { name: 'Student', icon: require('../../assets/images/student.jpg') },
    { name: 'Teacher', icon: require('../../assets/images/teacherlogo.jpg') },
    { name: 'Guest', icon: require('../../assets/images/guest.jpg') },
  ];

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <View style={styles.circle}>
          <Image source={require('../../assets/images/logo.jpg')} style={styles.logo} />
        </View>
        <View style={styles.halfCircle} />
        <Text style={styles.tagline}>Quirky Sigma Academy</Text>
      </View>

      <Text style={styles.chooseText}>Choose your option</Text>

      <View style={styles.grid}>
        {options.map((opt, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.optionButton, opt.name === 'Guest' && styles.guestButton]}
            onPress={() => navigation.navigate('LoginScreen')}
          >
            <Image source={opt.icon} style={styles.optionIcon} />
            <Text style={styles.optionText}>{opt.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', alignItems: 'center', paddingTop: 50 },
  header: { alignItems: 'center', marginBottom: 20 },
  circle: { borderWidth: 2, borderColor: '#000000', borderRadius: 80, padding: 10 },
  logo: { width: 100, height: 100 },
  halfCircle: {
    width: 200,
    height: 100,
    backgroundColor: 'black',
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
    marginTop: -30,
  },
  tagline: { fontSize: 16, fontWeight: '600', marginTop: 10, color: '#333' },
  chooseText: { fontSize: 18, fontWeight: '600', marginVertical: 20 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    width: '100%',
    paddingHorizontal: 20,
  },
  optionButton: {
    width: '40%', // Student + Teacher side by side
    alignItems: 'center',
    margin: 10,
    // backgroundColor: '#eee',
    paddingVertical: 20,
    borderRadius: 10,
  },
  guestButton: {
    width: '60%', // Guest centered, not stretched full width
    alignSelf: 'center',
  },
  optionIcon: { width: 80, height: 80, marginBottom: 10 }, // big image
  optionText: { fontSize: 16, fontWeight: '600', textAlign: 'center' },
});

