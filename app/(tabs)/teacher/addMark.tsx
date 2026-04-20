import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet } from 'react-native';

export default function AddMark() {
  const students = ['James Adderson', 'Rose Williams', 'Nisai Soriya'];

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Image source={require('../../../assets/images/resWhite.png')} style={styles.logo} />
        <Text style={styles.headerText}>ADD MARK</Text>
      </View>

      <View style={styles.subHeader}>
        <Text style={styles.bold}>Class: <Text style={styles.normal}>13 A</Text></Text>
        <Text style={styles.bold}>Date: <Text style={styles.normal}>12/12/21</Text></Text>
      </View>

      {students.map((name, i) => (
        <View key={i} style={styles.row}>
          <Text style={styles.student}>{name}</Text>
          <TextInput style={styles.input} placeholder="Mark" keyboardType="numeric" />
        </View>
      ))}

      <View style={styles.footer}>
        <Text style={styles.footerText}>Subject</Text>
        <Text style={styles.footerText}>Class</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,padding:20,backgroundColor:'#fff'},
  header:{flexDirection:'row',alignItems:'center',backgroundColor:'blue',padding:15,borderRadius:8,marginBottom:20},
  logo:{width:40,height:40,marginRight:10},
  headerText:{color:'#fff',fontSize:20,fontWeight:'700'},
  subHeader:{flexDirection:'row',justifyContent:'space-between',backgroundColor:'#ADD8E6',padding:10,borderRadius:6,marginBottom:20},
  bold:{fontWeight:'700',color:'black'},
  normal:{fontWeight:'400'},
  row:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',borderWidth:1,borderColor:'blue',borderRadius:6,padding:10,marginBottom:10},
  student:{fontSize:14},
  input:{borderWidth:1,borderColor:'#ccc',borderRadius:6,width:80,padding:5,textAlign:'center'},
  footer:{flexDirection:'row',justifyContent:'space-between',backgroundColor:'blue',padding:10,marginTop:20},
  footerText:{color:'#fff',fontWeight:'600'}
});
