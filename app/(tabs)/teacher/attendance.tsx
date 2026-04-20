import React, { useState } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import Checkbox from 'expo-checkbox';

export default function AttendanceScreen() {
  const [attendance, setAttendance] = useState({
    'Nisai Veasna': { present: false, absent: false },
    'James Anderson': { present: false, absent: false },
    'Rose Williams': { present: false, absent: false },
  });

  const toggleAttendance = (name: string, type: 'present' | 'absent') => {
    setAttendance(prev => ({
      ...prev,
      [name]: {
        present: type === 'present' ? !prev[name].present : false,
        absent: type === 'absent' ? !prev[name].absent : false,
      },
    }));
  };

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Image source={require('../../../assets/images/attenwhite.png')} style={styles.logo} />
        <Text style={styles.headerText}>ATTENDANCE</Text>
      </View>

      <View style={styles.subHeader}>
        <Text style={styles.subText}>
          <Text style={styles.bold}>Class</Text>: A67
        </Text>
        <Text style={styles.subText}>
          <Text style={styles.bold}>Date</Text>: 12/12/21
        </Text>
      </View>

      <View style={styles.tableHeader}>
        <Text style={styles.tableHeaderText}>Student Name</Text>
        <View style={styles.rightHeader}>
          <Text style={styles.tableHeaderText}>Present</Text>
          <Text style={styles.tableHeaderText}>Absent</Text>
        </View>
      </View>

      {Object.keys(attendance).map(name => (
        <View key={name} style={styles.row}>
          <Text style={styles.studentName}>{name}</Text>
          <View style={styles.checks}>
            <Checkbox
              value={attendance[name].present}
              onValueChange={() => toggleAttendance(name, 'present')}
              color={attendance[name].present ? 'blue' : undefined}
            />
            <Checkbox
              value={attendance[name].absent}
              onValueChange={() => toggleAttendance(name, 'absent')}
              color={attendance[name].absent ? 'blue' : undefined}
            />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'navy',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  logo: { width: 40, height: 40, marginRight: 10 },
  headerText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  subHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#ADD8E6', 
    padding: 10,
    borderRadius: 6,
    marginBottom: 15,
  },
  subText: { fontSize: 14, color: '#333' },
  bold: { fontWeight: '700' },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 6,
  },
  tableHeaderText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  rightHeader: { flexDirection: 'row', gap: 20 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  studentName: { fontSize: 14, fontWeight: '600', color: '#333' },
  checks: { flexDirection: 'row', gap: 20 },
});
