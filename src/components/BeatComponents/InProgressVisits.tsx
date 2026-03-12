import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import BeatsVisitCard from './BeatsVisitCard'

const InProgressVisits = ({visits, onCheckOut, onLocationPress, orderedVisitIds = new Set() }) => {
  return (
     <FlatList
      data={visits}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <BeatsVisitCard
          visit={item}
          status="progress"
          onCheckOut={onCheckOut}
          onLocationPress={onLocationPress}
          hasOrder={orderedVisitIds.has(String(item.id))}
        />
      )}
    />
  )
}

export default InProgressVisits

const styles = StyleSheet.create({})
