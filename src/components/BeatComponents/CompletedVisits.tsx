import { FlatList } from 'react-native';
import React from 'react';
import BeatsVisitCard from './BeatsVisitCard';

const CompletedVisits = ({ visits, onLocationPress }) => {
  return (
    <FlatList
      data={visits}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <BeatsVisitCard visit={item} status="completed" />
      )}
    />
  );
};

export default CompletedVisits;