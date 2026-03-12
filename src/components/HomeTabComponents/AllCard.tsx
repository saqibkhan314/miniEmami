
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import LiveStatus from './LiveStatus'
import Performance from './Performance'

const AllCard = () => {
  const [active, setActive] = useState<'live' | 'performance'>('live')

  return (
    <View style={styles.container}>
      <View style={styles.buttonRow}>

        <TouchableOpacity
          style={[styles.tab, active === 'live' && styles.activeTab, styles.statusButton]}
          onPress={() => setActive('live')}
          activeOpacity={0.8}
        >
          <Text style={[styles.tabText, active === 'live' && styles.activeText]}>
            Live Status
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, active === 'performance' && styles.activeTab, styles.performanceButton]}
          onPress={() => setActive('performance')}
          activeOpacity={0.8}
        >
          <Text style={[styles.tabText, active === 'performance' && styles.activeText]}>
            Performance
          </Text>
        </TouchableOpacity>

      </View>

      {active === 'live' ? <LiveStatus /> : <Performance />}
    </View>
  )
}

export default AllCard

const styles = StyleSheet.create({
  container: {},
  buttonRow: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 50,
    marginTop: 18,
   // padding: 3,
    backgroundColor: '#fff',
  },
  tab: {
    flex: 1,
    height: 39,
    
    alignItems: 'center',
    justifyContent: 'center',

  },
  activeTab: {
    backgroundColor: '#1a3c8f',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#999',
  },
  activeText: {
    color: '#fff',
    fontWeight: '600',
  },
  statusButton: {
    borderTopLeftRadius:20,
    borderBottomLeftRadius: 20,
  },
  performanceButton:{
     borderTopRightRadius:20,
    borderBottomRightRadius: 20,
  }
})