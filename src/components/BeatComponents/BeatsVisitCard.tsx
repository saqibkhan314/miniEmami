
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import CheckInModal from './CheckInModal';
import CheckOutModal from './CheckOutModal';

const BeatsVisitCard = React.memo(({ visit, selectedDate, todayDate, fullDate, onCheckIn, onCheckOut, status, hasActiveVisit, onLocationPress, hasOrder = false}) => {

    const navigation = useNavigation();

    console.log('status in beats visit card =====>>>>>> ',status);
     console.log('visits data in BeatsVisitCard =====>>>>> ',visit);
    

    const [showCheckInModal, setShowChecInModal] = useState(false)
    const [showCheckOutModal, setShowCheckOutModal] = useState(false);

   const isThisVisitInProgress = status === "progress";

  
   
    
    // Check if Check-In should be disabled
    const isCheckInDisabled = 
      hasActiveVisit && !isThisVisitInProgress;
  
  return (

    <TouchableOpacity
    activeOpacity={0.9}
  onPress={() =>
    navigation.navigate('OutletDetails', {
      visit: { ...visit, Visit_Status: status ?? visit?.Visit_Status },
      onCheckIn,
      onCheckOut,
      status,
       hasActiveVisit,
    })
  }
    >
    <View style={styles.card}>


  {status === "upcoming" ? (
  <View style={styles.blackStripe} />
) : status === "progress" ? (
  <View style={hasOrder ? styles.greenStripe : styles.orangeStripe} />
) : (
  <View style={styles.greenStripe} />
)}
      
     

      
      <View style={styles.topRow}>
        <View>

          <View style={styles.nameRow}>
            <Text style={styles.name}>{visit?.Visit_Name}</Text>

            <Icon
              name="check-circle"
              size={16}
              color="#2ecc71"
              style={{ marginLeft: 5 }}
            />
          </View>

          <Text style={styles.code}>#{visit?.id}</Text>

        </View>

        <View style={styles.iconContainer}>

          {/* <TouchableOpacity style={styles.icon}>
            <Icon name="location-on" size={22} color="#1e88e5" />
          </TouchableOpacity> */}

          <TouchableOpacity
  style={styles.icon}
 onPress={() =>
    onLocationPress?.({
      latitude: visit.Visit_Lat,
      longitude: visit.Visit_Long,
      Name: visit.Visit_Name,
      Address: visit.Visit_Address
    })
  }
>
  <Icon name="location-on" size={22} color="#1e88e5" />
</TouchableOpacity>


          <TouchableOpacity style={styles.icon}>
            <Icon name="call" size={22} color="#1e88e5" />
          </TouchableOpacity>

        </View>
      </View>


      {/* Channel Info */}
      <View style={styles.infoRow}>

        <View style={styles.infoItem}>
          <Text style={styles.label}>Class</Text>
          <Text style={styles.value}>{visit?.Visit_Class}</Text>
        </View>

        <View style={styles.infoItem}>
          <Text style={styles.label}>Sub Channel</Text>
          <Text style={styles.value}>{visit?.Visit_Channel}</Text>
        </View>

        <View style={styles.infoItem}>
          <Text style={styles.label}>Sub Channel 1</Text>
          <Text style={styles.value}>{visit?.Visit_Sub_Channel}</Text>
        </View>

        <View style={styles.infoItem}>
          <Text style={styles.label}>Sub Channel 2</Text>
          <Text style={styles.value}>Regular</Text>
        </View>

      </View>


      {/* Divider */}
      <View style={styles.divider} />


      {/* Address */}

      <View style={styles.addrAndCheckIn}>
         <Text style={styles.address}>
        {visit?.Visit_Address}
      </Text>

      

      {status === "upcoming" && selectedDate === todayDate && (
  <TouchableOpacity
    style={[styles.checkIn, isCheckInDisabled && styles.disabledCheckIn]}
    onPress={() => setShowChecInModal(true)}
    disabled={isCheckInDisabled }
  >
    <Text style={styles.checkInText}>Check In</Text>
  </TouchableOpacity>
)}

{/* {status === "progress" && (
  <TouchableOpacity
    style={styles.checkOut}
    onPress={() => onCheckOut(visit.id)}
  >
    <Text style={styles.checkOutText}>Check Out</Text>
  </TouchableOpacity>
)} */}

  {status === "progress" && (
  <TouchableOpacity
    style={styles.checkOut}
    onPress={() => setShowCheckOutModal(true)}
  >
    <Text style={styles.checkOutText}>Check Out</Text>
  </TouchableOpacity>
)}


     
      </View>
     

      <CheckInModal
        visible={showCheckInModal}
        fullDate={fullDate}
        address={visit?.Visit_Address}
        onClose={() => setShowChecInModal(false)}
        onConfirm={() => {
          onCheckIn(visit.id);
          setShowChecInModal(false);
          navigation.navigate('OutletDetails', {
            visit: { ...visit, Visit_Status: 'progress' },
            onCheckIn,
            onCheckOut,
            status: 'progress',
            hasActiveVisit: true,
          });
        }}
      />


      <CheckOutModal
  visible={showCheckOutModal}
  fullDate={fullDate}
  address={visit?.Visit_Address}
  onClose={() => setShowCheckOutModal(false)}
  onConfirm={() => {
    onCheckOut(visit.id);
    setShowCheckOutModal(false);
  }}
/>

    </View>
    </TouchableOpacity>
  );
});

export default BeatsVisitCard;



const styles = StyleSheet.create({

  card: {
    backgroundColor: '#ffffff',
    marginHorizontal: 10,
    marginTop: 10,
    borderRadius: 12,
    padding: 12,
    paddingLeft: 18,
    elevation: 3,
    position: 'relative',
    //borderWidth: 1
  },


  blackStripe: {
    position: 'absolute',
    left: 0,
    top: 2,
    bottom: 12,
    width: 6,
    height: 150,
    backgroundColor: '#000',
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
    
  },


   orangeStripe: {
    position: 'absolute',
    left: 0,
    top: 2,
    bottom: 12,
    width: 6,
    height: 150,
    backgroundColor: '#ff6a00',
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
    
  },
   greenStripe: {
    position: 'absolute',
    left: 0,
    top: 2,
    bottom: 12,
    width: 6,
    height: 150,
    backgroundColor: '#00ff22bb',
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
    
  },


  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },


  nameRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },


  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222'
  },


  code: {
    fontSize: 12,
    color: '#777',
    marginTop: 2
  },


  iconContainer: {
    flexDirection: 'row'
  },


  icon: {
    marginLeft: 10,
    backgroundColor: '#eef4ff',
    padding: 6,
    borderRadius: 20
  },


  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10
  },


  infoItem: {
    alignItems: 'flex-start'
  },


  label: {
    fontSize: 11,
    color: '#888'
  },


  value: {
    fontSize: 13,
    fontWeight: '500',
    color: '#222'
  },


  divider: {
    height: 1,
    backgroundColor: '#e5e5e5',
    marginTop: 10
  },


  address: {
    marginTop: 10,
    fontSize: 12,
    color: '#666'
  },

  addrAndCheckIn : {
    flexDirection: 'row'
  },
  checkIn : {
    alignSelf: 'flex-end',
    marginLeft: 160,
    backgroundColor: '#1a3c8f',
    height: 30,
    width: 80,
    borderRadius: 20,
    marginTop: 5
  },

  checkInText : {
    textAlign: 'center',
    paddingTop: 5,
    color: '#fff'
  },

checkOut: {
  alignSelf: 'flex-end',
  marginLeft: 160,
  backgroundColor: '#1a3c8f',
  height: 30,
  width: 90,
  borderRadius: 20,
  marginTop: 5,
  justifyContent: 'center',
  alignItems: 'center'
},

checkOutText:{
  color:'#fff',
  fontWeight:'600'
},

disabledCheckIn: {
    backgroundColor: '#cccccc',
    opacity: 0.6,
  },

});
