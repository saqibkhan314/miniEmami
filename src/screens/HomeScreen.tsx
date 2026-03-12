import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
//import MonthCalendar from '../components/MonthCalendar'
import { Header } from '../components/Header'
import HeaderCalendar from '../components/MonthCalendar'
import HomeScreenHeader from '../components/HomeTabComponents/HomeScreenHeader'
import SelectSR from '../components/HomeTabComponents/SelectSR'
import AllCard from '../components/HomeTabComponents/AllCard'

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      {/* <Header /> */}
     {/* <HeaderCalendar /> */}

     <HomeScreenHeader />

     <View style={styles.card}>
      <SelectSR />
      <AllCard />
     </View>
    
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  container: {
  flex: 1,
   backgroundColor: '#fff', 
  //  borderTopLeftRadius: 10,
  //  borderTopRightRadius: 20,
   borderColor: '#000'
  },
  card: {
    flex: 1,
     backgroundColor: '#fff',
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    marginTop: -24,       
    paddingTop: 16,
    paddingHorizontal: 16,
  }
})