import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Header } from '../components/Header'
import BeatDayModal from '../components/BeatComponents/BeatDayModal'
import HeaderCalendar from '../components/MonthCalendar'
import { addBeat, deleteBeat, fetchAllBeats, getAllBeats } from '../services/BeatServices'
import BeatCard from '../components/BeatComponents/BeatCard'

const BeatDayScreen = () => {
    const [showBeatDayModal, setBeatDayModal] = useState(false)
    const [beatdayName, setBeatdayName] = useState('');
    const [selectedDate, setSelectedDate] = useState(null);
    const [beats, setBeats] = useState([]);

//     const handleAddBeat = async () => {

//       console.log('selectedDate for beat ====>>>>> ', selectedDate);

      
      
      

//   if (!beatdayName || !selectedDate) {
//       alert('Add all fields')
//     return;
//   }

//   await addBeat(beatdayName, selectedDate);

//   fetchBeats();

//   setBeatDayModal(false)
//   setBeatdayName("");
//   setSelectedDate(null);
// };



  const handleAddBeat = async () => {
  if (!beatdayName || !selectedDate) {
    alert('Add all fields');
    return;
  }

  const normalizedSelectedDate = String(selectedDate).replace(/-/g, '/').trim();

  const isDateAlreadyPresent = beats.some((beat) => {
    const beatDate = String(beat?.beatDate ?? beat?._raw?.beat_date ?? '')
      .replace(/-/g, '/')
      .trim();

    return beatDate === normalizedSelectedDate;
  });

  if (isDateAlreadyPresent) {
    alert('Beat already exists for selected date');
    return;
  }

  await addBeat(beatdayName, selectedDate);
  await fetchBeats();

  setBeatDayModal(false);
  setBeatdayName('');
  setSelectedDate(null);
};


  const loadBeats = async () => {
  const beats = await fetchAllBeats();
  setBeats(beats);
};
  const handleDeleteBeat = async (beat) => {
  await deleteBeat(beat);
    loadBeats();

};

    const fetchBeats = async () => {
  const beats = await getAllBeats();
  setBeats(beats);
};
useEffect(()=>{
  fetchBeats();
},[])

  // console.log('beats ======>>>>>> ', beats);
  

  return (
    <View style={styles.container}>
      <Header title='Add Beat Day'/>
      {/* <HeaderCalendar /> */}

      {/* <BeatDayModal 
        visible={showBeatDayModal}
        beatdayName={beatdayName}
        setBeatdayName={setBeatdayName}
        onClose={() => setBeatDayModal(false)}
      /> */}

      <FlatList
  data={beats}
  numColumns={2}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <BeatCard beat={item}  onDelete={handleDeleteBeat}/>
  )}
/>

      <BeatDayModal 
  visible={showBeatDayModal}
  beatdayName={beatdayName}
  setBeatdayName={setBeatdayName}
  selectedDate={selectedDate}
  setSelectedDate={setSelectedDate}
  onAddBeat={handleAddBeat}
  onClose={() => setBeatDayModal(false)}
/>
       <TouchableOpacity
              style={styles.addBeatDayBtn}
              onPress={() => {
               setBeatDayModal(true)
              }}
            >
              <Text style={{ color: 'white', fontSize: 18 }}>Add Beat Day</Text>
            </TouchableOpacity>
    </View>
  )
}

export default BeatDayScreen

const styles = StyleSheet.create({
    container : {
        flex:1,
        backgroundColor: '#fff'
    },
    addBeatDayBtn: {
    width: '90%',
    bottom: 30,
    height: 60,
    backgroundColor: '#1a3c8f',
    position: 'absolute',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius:20
  },
  beatCard:{
  backgroundColor:"#f5f5f5",
  marginHorizontal:20,
  marginTop:10,
  padding:15,
  borderRadius:10
},

beatName:{
  fontSize:16,
  fontWeight:"600"
},

beatDate:{
  marginTop:4,
  color:"#666"
}
})