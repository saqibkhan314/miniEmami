

import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const generateMonthDates = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const dates = [];

  for (let i = 1; i <= daysInMonth; i++) {
    const d = new Date(year, month, i);

    dates.push({
      id: i.toString(),
      day: d.toLocaleDateString('en-US', { weekday: 'short' }),
      date: i,
    });
  }

  return dates;
};

const HeaderCalendar = ({selectedDate, setSelectedDate, todayDate}) => {
  // const todayDate = new Date().getDate();

  console.log('todayDate =====>>>>>> ', todayDate);
  
  // const [selectedDate, setSelectedDate] = useState(todayDate);

  const dates = generateMonthDates();

  const flatListRef = useRef(null);

  // useEffect(() => {
  //   setTimeout(() => {
  //     flatListRef.current?.scrollToIndex({
  //       index: todayDate - 1,
  //       animated: true,
  //     });
  //   }, 200);
  // }, []);

  //   useEffect(() => {
  //   setTimeout(() => {
  //     flatListRef.current?.scrollToIndex({
  //       index: todayDate - 1,
  //       animated: true,
  //       viewPosition: 0.5
  //     });
  //   }, 200);
  // }, []);

  useFocusEffect(
    useCallback(() => {
      const timer = setTimeout(() => {
        flatListRef.current?.scrollToIndex({
          index: todayDate - 1,
          animated: true,
          viewPosition: 0.5,
        });
      }, 200);

      return () => clearTimeout(timer);
    }, [todayDate]),
  );

  return (
    <View style={styles.headerContainer}>
      <View style={styles.topRow}>
        <View style={styles.searchBox}>
          <Icon name="search" size={20} color="#777" />
          <TextInput placeholder="Search" style={styles.searchInput} />
        </View>

        <View style={styles.bellContainer}>
          <Icon name="notifications" size={26} color="#fff" />

          <View style={styles.badge}>
            <Text style={styles.badgeText}>0</Text>
          </View>
        </View>
      </View>

      <FlatList
        ref={flatListRef}
        horizontal
        data={dates}
        keyExtractor={item => item.id}
        showsHorizontalScrollIndicator={false}
        getItemLayout={(data, index) => ({
          length: 77,
          offset: 77 * index,
          index,
        })}
        renderItem={({ item }) => {
          const isSelected = selectedDate === item.date;

          return (
            <TouchableOpacity
              style={[styles.dayContainer, isSelected && styles.selectedDay]}
              onPress={() => setSelectedDate(item.date)}
            >
              <Text style={[styles.dayText, isSelected && styles.selectedText]}>
                {item.day}
              </Text>

              <Text
                style={[styles.dateText, isSelected && styles.selectedText]}
              >
                {item.date}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

export default HeaderCalendar;

const styles = StyleSheet.create({
  headerContainer: {
    // backgroundColor: '#0F4FBF',
    // paddingTop: 15,
    // paddingBottom: 20,

    height: 200,
    backgroundColor: '#042987',
    paddingHorizontal: 16,
    // marginTop: 10
  },

  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    marginBottom: 15,
  },

  searchBox: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 25,
    alignItems: 'center',
    paddingHorizontal: 12,
    flex: 1,
    height: 40,
    marginTop: 10
  },

  searchInput: {
    marginLeft: 8,
    flex: 1,
  },

  bellContainer: {
    marginLeft: 15,
    backgroundColor: '#1E5FD8',
    padding: 10,
    borderRadius: 25,
    marginTop: 10
  },

  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: 'red',
    borderRadius: 10,
    paddingHorizontal: 4,
  },

  badgeText: {
    color: '#fff',
    fontSize: 10,
  },

  dayContainer: {
    width: 65,
    height: 70,
    marginHorizontal: 6,
    backgroundColor: '#1E5FD8',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },

  selectedDay: {
    backgroundColor: '#fff',
  },

  dayText: {
    color: '#fff',
    fontSize: 14,
  },

  dateText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  selectedText: {
    color: '#1E5FD8',
  },
});
