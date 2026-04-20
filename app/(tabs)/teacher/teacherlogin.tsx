import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

export default function TeacherLoginScreen() {
  const tasks = [
    { name: 'Attendance', icon: require('../../../assets/images/attendance.png') },
    { name: 'Homework', icon: require('../../../assets/images/homework.png') },
    { name: 'Result', icon: require('../../../assets/images/result.png') },
    { name: 'Exam Routine', icon: require('../../../assets/images/exam.png') },
    { name: 'Solution', icon: require('../../../assets/images/solution.png') },
    { name: 'Notice & Events', icon: require('../../../assets/images/notice.png') },
    { name: 'Add Account', icon: require('../../../assets/images/account.png') },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={require('../../../assets/images/teacher.jpg')} style={styles.logo} />

      <View style={styles.welcomeBox}>
        <Text style={styles.welcomeTitle}>Welcome Message →</Text>
        <Text style={styles.boldLine}>Hello Teacher...</Text>
        <Text style={styles.paragraph}>
          Remember to discipline students well and set a good example. One apple keeps a student in check...
        </Text>
      </View>

      <View style={styles.grid}>
        {tasks.map((task, index) => (
          <TouchableOpacity key={index} style={styles.taskButton}>
            <Image source={task.icon} style={styles.taskIcon} />
            <Text style={styles.taskText}>{task.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
    borderRadius: 60,
  },
  welcomeBox: {
    backgroundColor: '#007BFF',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    width: '100%',
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 10,
  },
  boldLine: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 5,
  },
  paragraph: {
    fontSize: 14,
    color: '#fff',
    lineHeight: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '100%',
  },
  taskButton: {
    width: '30%', // 3 per row
    alignItems: 'center',
    marginVertical: 15,
  },
  taskIcon: {
    width: 50,
    height: 50,
    marginBottom: 8,
  },
  taskText: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});
