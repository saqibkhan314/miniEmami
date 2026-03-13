import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import HeaderCalendar from '../components/MonthCalendar'
import Calendar from '../components/CalendarAndTabsComponent/Calendar'

const CalendarAndTabsScreen = () => {
  return (
    <View style={styles.container}>
      <Calendar/>
      <View style={styles.card}>

      </View> 
    </View>
        
       
  
  )
}

export default CalendarAndTabsScreen

const styles = StyleSheet.create({
    container:{
      flex: 1,
      // backgroundColor: '#4CAF50'
      backgroundColor: '#000000'
    },

    card: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    marginTop: -25,       
    paddingTop: 16,
    paddingHorizontal: 16,
    
    }


    
})