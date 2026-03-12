import {
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

export default function HomeScreenHeader() {
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#042987" />
      <View style={styles.searchAndBellRow}>
        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#aaa"
          />
          <MaterialCommunityIcons name="magnify" size={22} color="#aaa" />
        </View>

        <TouchableOpacity style={styles.bellButton} activeOpacity={0.7}>
          <MaterialCommunityIcons name="bell" size={22} color="#042987" />
        </TouchableOpacity>
      </View>

      <View style={styles.nameRow}>
        <Text style={styles.nameText}>
          Hey! <Text style={{ fontWeight: 600 }}>Saqib Khan</Text>👋
        </Text>
      </View>

     
      <View style={styles.salesRow}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={styles.salesText}>SR (Sales Representative) </Text>
          <MaterialIcons
            name="keyboard-arrow-down"
            color="#ffffff"
            size={30}
            style={{ marginTop: 20, paddingLeft: 5 }}
          />    
        </View>
      </View>

      <View >
        <Text style={styles.currText}>Current Dashboard View</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 200,
    backgroundColor: '#042987',
    paddingHorizontal: 16,
    //paddingVertical: 32
  },
  searchAndBellRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingTop: 10,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 25,
    paddingHorizontal: 14,
    height: 44,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  bellButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameRow: {
    // color: '#fff'
  },
  nameText: {
    color: '#fff',
    paddingTop: 15,
  },
  salesRow: {
    
  },
  salesText: {
    color: '#fff',
    paddingTop: 25,
    fontWeight: 600,
    flexDirection: 'row',
    fontSize: 17,
  },
  currText: {
    paddingBottom: 10,
    color: '#fff',
  },
});
