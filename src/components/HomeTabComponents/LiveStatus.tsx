import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import Fontisto from 'react-native-vector-icons/Fontisto';

const LiveStatus = () => {
  return (
    <View style={styles.container}>
      <View style={styles.row1}>
        <View style={styles.schedule}>
          <View style={styles.bothPlusAndSchedule}>
            <View>
              <Text style={{ fontSize: 25, paddingLeft: 9, color: '#1a3c8f' }}>
                +
              </Text>
            </View>
            <Text style={{ color: '#1a3c8f' }}>Schedule Beat</Text>
          </View>
        </View>

        <View style={styles.store}>
          <View style={styles.storeNameView}>
            <Text style={styles.storeText}>Shree Ji General Store</Text>
          </View>
          <View style={styles.beatView}>
            <Text style={styles.beatText}>Current Beat</Text>
          </View>
        </View>
      </View>

      <View style={styles.row2}>
        <View style={styles.timeView}>
          <View style={styles.time}>
            <Text style={styles.timeText}>9:22</Text>
            <Fontisto
              name="clock"
              color="#9fac15"
              size={20}
              style={{ marginTop: 5, paddingLeft: 24 }}
            />
          </View>
          <View style={{ paddingLeft: 10 }}>
            <Text style={{ fontWeight: 700, fontSize: 15 }}>AM</Text>
          </View>

          <View style={styles.attendanceTime}>
            <Text style={styles.attendanceTimeText}>Attendance</Text>
            <Text>Time</Text>
          </View>
        </View>

        <View style={styles.timeView}>
          <View style={styles.time}>
            <Text style={[styles.timeText, { color: '#01df1f' }]}>Active</Text>
          </View>

          <View style={styles.attendanceStatus}>
            <Text style={styles.attendanceStatusText}>Attendance</Text>
            <Text style={{ paddingLeft: 10 }}>Status</Text>
          </View>
        </View>

        <View style={styles.timeView}>
          <View style={styles.time}>
            <Text style={styles.emoji}>🖼️</Text>
          </View>

          <View style={{ paddingTop: 15 }}>
            <Text style={styles.attendanceStatusText}>Attendance</Text>
            <Text style={{ paddingLeft: 10 }}>Image</Text>
          </View>
        </View>
      </View>

      <View style={styles.row3}>
        <View style={styles.PlanedOutletView}>
          <View style={styles.time}>
            <Text style={styles.timeText}>9</Text>
          </View>
          <View style={{ paddingLeft: 10 }}>
            <Text style={{ paddingTop: 10 }}>Planned</Text>
            <Text>Outlet</Text>
          </View>
        </View>

        <View style={styles.PlanedOutletView}>
          <View style={styles.time}>
            <Text style={styles.timeText}>33%</Text>
          </View>
          <View style={{ paddingLeft: 10 }}>
            <Text style={{ paddingTop: 10 }}>ISC (In %)</Text>
          </View>
        </View>

        <View style={styles.PlanedOutletView}>
          <View style={styles.time}>
            <Text style={styles.timeText}>2/5</Text>
          </View>
          <View style={{ paddingLeft: 9 }}>
            <Text style={{ paddingTop: 10 }}>Productive v/s</Text>
            <Text>Total Call</Text>
          </View>
        </View>
      </View>

      <View style={styles.foodOrder}>
       <View style = {{width:'70%'}}>
         <Text style={{paddingTop: 10, paddingLeft: 10,fontWeight: 700, fontSize:18 }}>44.2K</Text>
         <Text style={{paddingTop: 10, paddingLeft: 10}}>Food Order <Text style={{fontWeight:300}}>(In Thousand)</Text></Text>
       </View>
       <View style = {{width: '30%'}}>
          <Text style={{paddingLeft:60, paddingTop: 8, fontSize:30}}>🍔</Text>
       </View>
      </View>
    </View>
  );
};

export default LiveStatus;

const styles = StyleSheet.create({
  container: {},
  row1: {
    flexDirection: 'row',
  },
  schedule: {
    height: 80,
    backgroundColor: '#e1eef6',
    width: 110,
    marginTop: 10,
    borderRadius: 10,
  },
  bothPlusAndSchedule: {
    paddingTop: 10,
    paddingLeft: 8,
  },
  store: {
    height: 80,
    width: 234.9,
    marginLeft: 10,
    marginTop: 10,
    borderWidth: 0.5,
    borderRadius: 10,
    //elevation: 1
    borderColor: '#cbcbcb',
  },
  storeNameView: {
    paddingLeft: 10,
    paddingTop: 10,
  },
  beatView: {
    // paddingTop: 10
  },
  storeText: {
    fontWeight: 600,
    fontSize: 18,
  },
  beatText: {
    paddingTop: 15,
    paddingLeft: 10,
  },

  row2: {
    flexDirection: 'row',
    gap: 11,
  },
  timeView: {
    height: 100,
    width: 110,
    borderWidth: 1,
    marginTop: 12,
    borderRadius: 10,
    borderColor: '#cbcbcb',
  },

  time: {
    paddingTop: 10,
    paddingLeft: 10,
    flexDirection: 'row',
  },

  timeText: {
    fontWeight: 700,
    fontSize: 17,
  },

  attendanceTime: {
    paddingTop: 4,
    paddingLeft: 10,
  },

  attendanceTimeText: {},

  attdTime: {
    paddingLeft: 10,
  },

  attendanceStatus: {
    paddingTop: 28,
  },
  attendanceStatusText: {
    paddingLeft: 10,
  },

  emoji: {
    fontSize: 25,
  },

  row3: {
    flexDirection: 'row',
    gap: 11,
  },

  PlanedOutletView: {
    height: 100,
    width: 110,
    borderWidth: 1,
    marginTop: 12,
    borderRadius: 10,
    borderColor: '#cbcbcb',
  },
  foodOrder: {
    height: 71,
    width: 355,
    // backgroundColor:'red',
    marginTop: 10,
   borderColor: '#cbcbcb',
   borderWidth: 1,
   borderRadius: 10,
   flexDirection: 'row'
  }
});
