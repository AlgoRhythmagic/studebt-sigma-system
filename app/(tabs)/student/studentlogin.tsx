import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Animated, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function StudentLoginScreen() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const sidebarAnim = useState(new Animated.Value(-width))[0];

  const toggleSidebar = () => {
    if (sidebarOpen) {
      Animated.timing(sidebarAnim, { toValue: -width, duration: 300, useNativeDriver: false }).start(() => setSidebarOpen(false));
    } else {
      setSidebarOpen(true);
      Animated.timing(sidebarAnim, { toValue: 0, duration: 300, useNativeDriver: false }).start();
    }
  };

  const tasks = [
    { name: 'Attendance', icon: require('../../../assets/images/attendance.png') },
    { name: 'Homework', icon: require('../../../assets/images/homework.png') },
    { name: 'Result', icon: require('../../../assets/images/result.png') },
    { name: 'Exam Routine', icon: require('../../../assets/images/exam.png') },
    { name: 'Solution', icon: require('../../../assets/images/solution.png') },
    { name: 'Quiz', icon: require('../../../assets/images/notice.png') },
  ];

  const sidebarOptions = [
    { name: 'Profile of School', icon: require('../../../assets/images/school.png') },
    { name: 'Profile of Publication', icon: require('../../../assets/images/publication.png') },
    { name: 'Emergency Contacts', icon: require('../../../assets/images/emergancy.png') },
    { name: 'Settings', icon: require('../../../assets/images/setting.png') },
    { name: 'Logout', icon: require('../../../assets/images/logout.png') },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={toggleSidebar} style={styles.menuButton}>
          <Text style={styles.menuLines}>≡</Text>
        </TouchableOpacity>
        <Text style={styles.headerText}>STUDENT LOGIN</Text>
      </View>

      <View style={styles.logoContainer}>
        <Image source={require('../../../assets/images/student.jpg')} style={styles.logo} />
      </View>

      <View style={styles.paragraph}>
        <Text style={styles.paragraphText}>
          Welcome students! Please select your tasks below to manage your studies and activities.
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

      {sidebarOpen && (
        <Animated.View style={[styles.sidebar, { left: sidebarAnim }]}>
          <TouchableOpacity onPress={toggleSidebar} style={styles.backButton}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <View style={styles.sidebarTop}>
            <View style={styles.graySquare} />
          </View>

          <View style={styles.sidebarOptions}>
            {sidebarOptions.map((opt, i) => (
              <TouchableOpacity key={i} style={styles.sidebarItem}>
                <Image source={opt.icon} style={styles.sidebarIcon} />
                <Text style={styles.sidebarText}>{opt.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'navy',
    padding: 15,
  },
  menuButton: { marginRight: 10 },
  menuLines: { fontSize: 24, color: '#fff', fontWeight: '700' },
  headerText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  logoContainer: { alignItems: 'center', marginVertical: 20 },
  logo: { width: 80, height: 80 },
  paragraph: {
    backgroundColor: 'blue',
    padding: 10,
    marginHorizontal: 20,
    borderRadius: 6,
    marginBottom: 20,
  },
  paragraphText: { color: '#fff', fontSize: 14, textAlign: 'center' },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    padding: 20,
  },
  taskButton: {
    width: '40%',
    alignItems: 'center',
    margin: 10,
    paddingVertical: 20,
    borderRadius: 10,
  },
  taskIcon: { width: 60, height: 60, marginBottom: 10 },
  taskText: { fontSize: 14, fontWeight: '600' },
  sidebar: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: width * 0.6,
    backgroundColor: '#001f3f',
    zIndex: 10,
  },
  backButton: { padding: 15, backgroundColor: '#003366' },
  backText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  sidebarTop: { alignItems: 'center', padding: 20 },
  graySquare: { width: 80, height: 80, backgroundColor: 'gray' },
  sidebarOptions: { marginTop: 10 },
  sidebarItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderColor: '#003366',
  },
  sidebarIcon: { width: 30, height: 30, marginRight: 10 },
  sidebarText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
