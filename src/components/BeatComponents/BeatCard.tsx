// import React from "react";
// import { View, Text, StyleSheet } from "react-native";

// const BeatCard = ({ beat }) => {
//   return (
//     <View style={styles.card}>
      
//       <View style={styles.row}>
//         <Text style={styles.beatName}>{beat.beatName}</Text>
//         <Text style={styles.date}>{beat.beatDate}</Text>
//       </View>

//     </View>
//   );
// };

// export default BeatCard;

// const styles = StyleSheet.create({

//   card:{
//     backgroundColor:"#fff",
//     marginHorizontal:15,
//     marginTop:12,
//     padding:15,
//     borderRadius:12,
//     elevation:3, // android shadow
//     shadowColor:"#000",
//     shadowOpacity:0.1,
//     shadowRadius:5,
//     shadowOffset:{width:0,height:2}
//   },

//   row:{
//     flexDirection:"row",
//     justifyContent:"space-between",
//     alignItems:"center"
//   },

//   beatName:{
//     fontSize:16,
//     fontWeight:"600",
//     color:"#000"
//   },

//   date:{
//     fontSize:14,
//     color:"#666"
//   }

// });




















import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

const BeatCard = ({ beat , onDelete}) => {
    // console.log('beat ======>>>>>> ', beat);
    
  return (
    <View style={styles.card}>

      {/* Delete Button */}
      <TouchableOpacity
        style={styles.deleteIcon}
        // onPress={() => onDelete(beat)}
         onPress={() => onDelete(beat)}
      >
        <Ionicons name="close-circle" size={22} color="grey" />
      </TouchableOpacity>

      {/* Card Click */}
      <TouchableOpacity >

        <View style={styles.topRow}>
          <View style={{flex:1}}>
            <Text style={styles.beatName}>
              {beat.beatName}
            </Text>

            <Text style={styles.date}>
              {beat.beatDate}
            </Text>
          </View>
        </View>

      </TouchableOpacity>

      <View style={styles.unitRow}></View>

    </View>
  );
};

export default BeatCard;


const styles = StyleSheet.create({

  card: {
    width: '40%',
    backgroundColor: '#fff',
    borderRadius: 12,
    // padding: 10,
    marginLeft:25,
    marginTop: 10,
    marginBottom: 12,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#1a3c8f',
    //alignContent:'center',
  //alignItems: 'center'
  },

  deleteIcon:{
    position:'absolute',
    right:8,
    top:8,
    zIndex:10
  },

  topRow:{
    flexDirection:'row',
    alignItems:'center',
  },

  beatName:{
    fontSize:16,
    fontWeight:'600',
    color:'#000',
    paddingLeft: 10
  },

  date:{
    marginTop:4,
    fontSize:14,
    color:'#1a3c8f',
     paddingLeft: 10
  },
   unitRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 6,
  },

});