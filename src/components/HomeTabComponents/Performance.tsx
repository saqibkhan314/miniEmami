import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const Performance = () => {
  return (
    <View>
      <View style={styles.foodOrder}>
        <View style={{ width: '70%' }}>
          <Text
            style={{
              paddingTop: 10,
              paddingLeft: 10,
              fontWeight: 700,
              fontSize: 18,
            }}
          >
            13.2K/21.6K
          </Text>
          <Text style={{ paddingTop: 10, paddingLeft: 10, fontWeight: 500 }}>
            Food Order <Text style={{ fontWeight: 300 }}>(In Thousand)</Text>
          </Text>
        </View>
        <View style={{ width: '30%' }}>
          <Text style={{ paddingLeft: 60, paddingTop: 8, fontSize: 30 }}>
            🍔
          </Text>
        </View>
      </View>

      <View style={styles.foodOrder}>
        <View style={{ width: '70%' }}>
          <Text
            style={{
              paddingTop: 10,
              paddingLeft: 10,
              fontWeight: 700,
              fontSize: 18,
            }}
          >
            112L / 220L
          </Text>
          <Text style={{ paddingTop: 10, paddingLeft: 10, fontWeight: 500 }}>
            Oil <Text style={{ fontWeight: 300 }}>(In Thousand)</Text>
          </Text>
        </View>
        <View style={{ width: '30%' }}>
          <Text style={{ paddingLeft: 60, paddingTop: 8, fontSize: 30 }}>
            💧
          </Text>
        </View>
      </View>

      <View style={styles.totalLines}>
            <View style={styles.totalLinesSold}>
              <View style={styles.numbertextview}>
                <Text style={styles.numbertext}>22</Text>
                <Text style={styles.arrowUp}>▼</Text>
              </View>
              <View style={styles.TLS}>
                <Text style={styles.TLStext}>TLS (Total Lines Sold)</Text>
              </View>
            </View>

            <View style={[styles.totalLinesSold, {marginLeft: 13}]}>
              <View style={styles.numbertextview}>
                <Text style={styles.numbertext}>22</Text>
                <Text style={styles.arrowDown}>▲</Text>
              </View>
              <View style={styles.TLS}>
                <Text style={styles.TLStext}>TLS (Total Lines Sold)</Text>
              </View>
            </View>
      </View>


      <View style={styles.row3}>
          <View style={styles.daysWorkedView}>
            <View style={styles.numberTextView}>
              <Text style={styles.numbertext}>11</Text>
            </View>
            <View style={styles.TLS}>
                <Text style={styles.TLStext}>Days Worked</Text>
              </View>
          </View>

          <View style={styles.daysWorkedView}>
            <View style={styles.numberTextView}>
              <Text style={styles.numbertext}>44</Text>
            </View>
            <View style={styles.TLS}>
                <Text style={styles.TLStext}>Outlet Visited</Text>
              </View>
          </View>

          <View style={styles.daysWorkedView}>
            <View style={styles.numberTextView}>
              <Text style={styles.numbertext}>92</Text>
            </View>
            <View style={styles.TLS}>
                <Text style={styles.TLStext}>Total Outlet</Text>
              </View>
          </View>
      </View>


      <View style={styles.totalLines}>
            <View style={styles.totalLinesSold}>
              <View style={styles.numbertextview}>
                <Text style={styles.numbertext}>11/9</Text>
                <Text style={styles.arrowUp}>▼</Text>
              </View>
              <View style={styles.TLS}>
                <Text style={styles.TLStext}>MBO</Text>
              </View>
            </View>

            <View style={[styles.totalLinesSold, {marginLeft: 13}]}>
              <View style={styles.numbertextview}>
                <Text style={styles.numbertext}>4</Text>
                <Text style={styles.arrowUp}>▼</Text>
              </View>
              <View style={styles.TLS}>
                <Text style={styles.TLStext}>Bill Cuts</Text>
              </View>
            </View>
      </View>
    </View>
  );
};

export default Performance;

const styles = StyleSheet.create({
  foodOrder: {
    height: 71,
    width: 355,
    // backgroundColor:'red',
    marginTop: 10,
    borderColor: '#cbcbcb',
    borderWidth: 1,
    borderRadius: 10,
    flexDirection: 'row',
  },
  totalLines: {
    flexDirection: 'row'
    
  },
  totalLinesSold : {
    height: 80,
    width: 170,
    // backgroundColor: 'red',
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#cbcbcb',
    borderRadius: 10
  },
  numbertextview: {
    flexDirection: 'row'
  },
  numbertext:{
    paddingLeft: 10,
    paddingTop: 10,
    fontSize: 20,
    fontWeight: 600
  },
  TLS: {
   
  },

  TLStext: {
    marginTop: 10,
    paddingLeft: 10
  },
  arrowUp: {
     paddingLeft: 10,
    paddingTop: 12,
    fontSize: 15,
    color: 'red'
    
  },
  arrowDown: {
     paddingLeft: 10,
    paddingTop: 12,
    fontSize: 15,
    color: '#01df1f'
  },

  row3: {
    flexDirection: 'row',
    gap: 11
  },
  daysWorkedView : {
    width: 110,
    height: 80,
   // backgroundColor: 'red',
    marginTop: 10,
    borderWidth: 1,
     borderColor: '#cbcbcb',
     borderRadius: 10
  },

  // numberText : {

  // }

});
