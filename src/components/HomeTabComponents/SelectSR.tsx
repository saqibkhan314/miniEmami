import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const SelectSR = () => {
  return (
    <View style={styles.container}>
     <View style={styles.selectSR}> 
       <Ionicons name="person" color="#042987" size={20} style={styles.person} />
        <Text style={styles.text}>Ram Kumar (SR)</Text>
        <MaterialIcons  name="keyboard-arrow-down"  color="#bebebe"  size={28} style={styles.arrow}/>   
     </View>
    </View>
  )
}

export default SelectSR

const styles = StyleSheet.create({
    container : {
        
    },
    selectSR : {
        borderWidth: 0.5,
        borderColor: '#bebebe',
        marginTop: 5,
        borderRadius: 50,
        height: 40,
        flexDirection: 'row'
    },
    text:{
        paddingLeft: 10,
        paddingTop: 7,
        fontSize: 16
    },
    person : {
        paddingLeft: 10,
        paddingTop: 8
    },
    arrow :{
     //alignSelf: 'flex-end'
    // marginLeft: 20
    paddingLeft: 160,
    paddingTop: 5
    }
})