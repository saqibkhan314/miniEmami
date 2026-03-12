
// import { StyleSheet, Text, View } from 'react-native'
// import React, { useState } from 'react'
// import HeaderCalendar from '../components/MonthCalendar'
// import MapIntegration from '../components/BeatComponents/MapIntegration'
// import { ScrollView } from 'react-native/types_generated/Libraries/Animated/AnimatedExports'


// const BeatPlanScreen = () => {
//    const todayDate = new Date().getDate();
//   const [selectedDate, setSelectedDate] = useState(todayDate);
//   return (
//     <View style={styles.container}>
//       {/* <Header /> */}
//      <HeaderCalendar selectedDate={selectedDate}  setSelectedDate={setSelectedDate} todayDate={todayDate}/>

     

//      <ScrollView style={styles.card}>
//       <MapIntegration selectedDate={selectedDate} todayDate={todayDate}/>
//      </ScrollView>
    
//     </View>
//   )
  
// }

// export default BeatPlanScreen

// const styles = StyleSheet.create({
//   container: {
//   flex: 1,
//    backgroundColor: '#fff', 
//   //  borderTopLeftRadius: 10,
//   //  borderTopRightRadius: 20,
//    borderColor: '#000'
//   },
//   card: {
//     flex: 1,
//      backgroundColor: '#fff',
//     borderTopLeftRadius: 35,
//     borderTopRightRadius: 35,
//     marginTop: -24,       
//     paddingTop: 16,
//     paddingHorizontal: 16,
//   }
// })


















import { StyleSheet, View, ScrollView } from 'react-native';
import React, { useState } from 'react';
import HeaderCalendar from '../components/MonthCalendar';
import MapIntegration from '../components/BeatComponents/MapIntegration';

const BeatPlanScreen = () => {
  const todayDate = new Date().getDate();
  const [selectedDate, setSelectedDate] = useState(todayDate);

  return (
    <View style={styles.container}>
      <HeaderCalendar
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        todayDate={todayDate}
      />

      <ScrollView
        style={styles.card}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <MapIntegration selectedDate={selectedDate} todayDate={todayDate} />
      </ScrollView>
    </View>
  );
};

export default BeatPlanScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    marginTop: -24,
  },
  scrollContent: {
    paddingTop: 16,
    paddingHorizontal: 16,
    paddingBottom: 5,
    //backgroundColor: 'red'
  },
});
