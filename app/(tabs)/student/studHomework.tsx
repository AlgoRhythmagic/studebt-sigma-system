import React from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function HomeworkScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require('../../../assets/images/HWhite.png')} style={styles.logo} />
        <Text style={styles.headerText}>HOMEWORK</Text>
      </View>

      <Text style={styles.exampleText}>Math_2067/6/7 &lt;homework file name&gt;</Text>

      <TextInput
        style={styles.commentBox}
        placeholder="Write your homework description or comments here..."
        multiline
      />

      <TouchableOpacity style={styles.downloadButton}>
        <Text style={styles.downloadText}>Download Your Homework</Text>
      </TouchableOpacity>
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
    marginBottom: 20,
  },
  logo: { width: 40, height: 40, marginRight: 10 },
  headerText: { color: '#fff', fontSize: 20, fontWeight: '700' },
  exampleText: {
    color: 'blue',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
  commentBox: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    height: 200,
    padding: 15,
    fontSize: 16,
    textAlignVertical: 'top',
    marginBottom: 20,
  },
  downloadButton: {
    backgroundColor: 'navy',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  downloadText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
