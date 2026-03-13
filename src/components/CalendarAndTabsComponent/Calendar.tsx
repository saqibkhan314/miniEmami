
// import React, { useCallback, useEffect, useRef, useState } from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   TouchableOpacity,
//   StyleSheet,
//   ScrollView,
//   Dimensions,
//   StatusBar,
//   Platform,
// } from 'react-native';

// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';




// const { width: SCREEN_WIDTH } = Dimensions.get('window');
// const GREEN = '#4CAF50';
// const GREEN_DARK = '#388E3C';
// const GREEN_LIGHT = '#C8E6C9';
// const WHITE = '#FFFFFF';
// const GREY_TEXT = '#9E9E9E';


// const WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// /** Returns Monday-anchored weekday index (0=Mon … 6=Sun) */
// const monIndex = (jsDay) => (jsDay === 0 ? 6 : jsDay - 1);

// /** Build full month grid – 6 rows × 7 cols; null for padding cells */
// const buildMonthGrid = (year, month) => {
//   const firstDay = new Date(year, month, 1).getDay();
//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   const prevMonthDays = new Date(year, month, 0).getDate();

//   const leadingBlanks = monIndex(firstDay);
//   const cells = [];

//   // Previous month tail
//   for (let i = leadingBlanks - 1; i >= 0; i--) {
//     cells.push({ date: prevMonthDays - i, currentMonth: false, month: month - 1 });
//   }
//   // Current month
//   for (let d = 1; d <= daysInMonth; d++) {
//     cells.push({ date: d, currentMonth: true, month });
//   }
//   // Next month head – fill to complete last row
//   let nextDay = 1;
//   while (cells.length % 7 !== 0) {
//     cells.push({ date: nextDay++, currentMonth: false, month: month + 1 });
//   }
//   return cells;
// };


// const buildWeekStrip = (year, month) => {
//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   return Array.from({ length: daysInMonth }, (_, i) => {
//     const d = new Date(year, month, i + 1);
//     return {
//       id: String(i + 1),
//       day: WEEKDAY_LABELS[monIndex(d.getDay())],
//       date: i + 1,
//     };
//   });
// };

// const MONTH_NAMES = [
//   'January', 'February', 'March', 'April', 'May', 'June',
//   'July', 'August', 'September', 'October', 'November', 'December',
// ];
// const WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
// const DAY_SUFFIXES = ['th', 'st', 'nd', 'rd'];
// const getSuffix = (n) => {
//   const v = n % 100;
//   if (v >= 11 && v <= 13) return 'th';
//   return DAY_SUFFIXES[n % 10] ?? 'th';
// };




// const GreenCalendar = () => {
//   const today = new Date();
//   const [selectedDate, setSelectedDate] = useState(today.getDate());
//   const [viewMode, setViewMode] = useState('week'); // 'week' | 'month'
//   const [year] = useState(today.getFullYear());
//   const [month] = useState(today.getMonth());

//   const weekDates = buildWeekStrip(year, month);
//   const monthGrid = buildMonthGrid(year, month);
//   const flatListRef = useRef(null);

//   // Scroll week strip to today on mount / screen focus
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       flatListRef.current?.scrollToIndex({
//         index: today.getDate() - 1,
//         animated: true,
//         viewPosition: 0.5,
//       });
//     }, 300);
//     return () => clearTimeout(timer);
//   }, []);

 
//   const selectedDateObj = new Date(year, month, selectedDate);
//   const dateLabel = `${WEEKDAY_SHORT[selectedDateObj.getDay()]}, ${MONTH_NAMES[month].slice(0, 3)} ${selectedDate}`;

//   const toggleView = () => setViewMode(v => (v === 'week' ? 'month' : 'week'));


//   const renderWeekItem = ({ item }) => {
//     const isSelected = selectedDate === item.date;
//     const isToday = item.date === today.getDate();
//     return (
//       <TouchableOpacity
//         style={styles.weekCell}
//         onPress={() => setSelectedDate(item.date)}
//         activeOpacity={0.75}
//       >
//         <Text style={[styles.weekDayLabel, isSelected && styles.weekDayLabelSelected]}>
//           {item.day}
//         </Text>
//         <View style={[
//           styles.weekDateBubble,
//           isSelected && styles.weekDateBubbleSelected,
//         ]}>
//           <Text style={[styles.weekDateText, isSelected && styles.weekDateTextSelected]}>
//             {item.date}
//           </Text>
//           {isToday && !isSelected && <View style={styles.dotIndicator} />}
//         </View>
//       </TouchableOpacity>
//     );
//   };

 
//   const renderMonthGrid = () => (
//     <View style={styles.monthGrid}>
//       <View style={styles.monthHeaderRow}>
//         {WEEKDAY_LABELS.map(d => (
//           <Text key={d} style={styles.monthHeaderLabel}>{d}</Text>
//         ))}
//       </View>
     
//       <View style={styles.monthCells}>
//         {monthGrid.map((cell, idx) => {
//           const isSelected = cell.currentMonth && cell.date === selectedDate;
//           const isToday = cell.currentMonth && cell.date === today.getDate();
//           return (
//             <TouchableOpacity
//               key={idx}
//               style={styles.monthCell}
//               onPress={() => cell.currentMonth && setSelectedDate(cell.date)}
//               activeOpacity={0.7}
//             >
//               <View style={[
//                 styles.monthDateBubble,
//                 isSelected && styles.monthDateBubbleSelected,
//               ]}>
//                 <Text style={[
//                   styles.monthDateText,
//                   !cell.currentMonth && styles.monthDateTextGrey,
//                   isSelected && styles.monthDateTextSelected,
//                 ]}>
//                   {cell.date}
//                 </Text>
//                 {isToday && !isSelected && <View style={styles.monthDotIndicator} />}
//               </View>
//             </TouchableOpacity>
//           );
//         })}
//       </View>
//     </View>
//   );

//   return (
  
//       <View style={styles.header}>
//          <StatusBar backgroundColor={GREEN} barStyle="light-content" />
        
//         <View style={styles.topBar}>
          

//           <TouchableOpacity style={styles.dateTitleRow} onPress={toggleView} activeOpacity={0.8}>
//             <Text style={styles.dateTitle}>{dateLabel}</Text>
//             <MaterialIcons  name={viewMode === 'week' ? 'keyboard-arrow-down' : 'keyboard-arrow-up'} size={16} color={WHITE} />
//           </TouchableOpacity>

          
//         </View>

      
//         {viewMode === 'week' ? (
//           <FlatList
//             ref={flatListRef}
//             horizontal
//             data={weekDates}
//             keyExtractor={item => item.id}
//             showsHorizontalScrollIndicator={false}
//             contentContainerStyle={styles.weekStrip}
//             getItemLayout={(_, index) => ({ length: 56, offset: 56 * index, index })}
//             renderItem={renderWeekItem}
//           />
//         ) : (
//           renderMonthGrid()
//         )}
//       </View>

   
//   );
// };

// export default GreenCalendar;

// const styles = StyleSheet.create({
 
//   header: {
//     backgroundColor: GREEN,
//     paddingTop: Platform.OS === 'android' ? 36 : 52,
//     paddingHorizontal: 16,
//     shadowColor: GREEN_DARK,
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.35,
//     shadowRadius: 10,
//     //elevation: 10,
//     bottom: 15
    
//   },

//   topBar: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 18,
//     justifyContent: 'center'
//   },

//   todayBtn: {
//     borderWidth: 1.5,
//     borderColor: WHITE,
//     borderRadius: 20,
//     paddingHorizontal: 14,
//     paddingVertical: 6,
//   },
//   todayBtnText: {
//     color: WHITE,
//     fontSize: 14,
//     fontWeight: '600',
//   },

//   dateTitleRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//   },
//   dateTitle: {
//     color: WHITE,
//     fontSize: 16,
//     fontWeight: '700',
//     letterSpacing: 0.3,
//   },

//   addBtn: {
//     backgroundColor: 'rgba(255,255,255,0.25)',
//     width: 34,
//     height: 34,
//     borderRadius: 17,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

  
//   weekStrip: {
  
//     paddingBottom: 25
//   },
//   weekCell: {
//     width: 48,
//     marginHorizontal: 4,
//     alignItems: 'center',
//   },
//   weekDayLabel: {
//     color: 'rgba(255,255,255,0.75)',
//     fontSize: 12,
//     marginBottom: 6,
//     fontWeight: '500',
//   },
//   weekDayLabelSelected: {
//     color: WHITE,
//     fontWeight: '700',
//   },
//   weekDateBubble: {
//     width: 38,
//     height: 38,
//     borderRadius: 12,
//     backgroundColor: 'rgba(255,255,255,0.18)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   weekDateBubbleSelected: {
//     backgroundColor: WHITE,
//   },
//   weekDateText: {
//     color: WHITE,
//     fontSize: 16,
//     fontWeight: '700',
//   },
//   weekDateTextSelected: {
//     color: GREEN,
//   },
//   dotIndicator: {
//     position: 'absolute',
//     bottom: 4,
//     width: 5,
//     height: 5,
//     borderRadius: 3,
//     backgroundColor: WHITE,
//   },

 
//   monthGrid: {
//     marginBottom: 14
//   },
//   monthHeaderRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     marginBottom: 8,
//   },
//   monthHeaderLabel: {
//     color: 'rgba(255,255,255,0.8)',
//     fontSize: 12,
//     fontWeight: '600',
//     width: (SCREEN_WIDTH - 32) / 7,
//     textAlign: 'center',
//   },
//   monthCells: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//   },
//   monthCell: {
//     width: (SCREEN_WIDTH - 32) / 7,
//     height: 42,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   monthDateBubble: {
//     width: 34,
//     height: 34,
//     borderRadius: 17,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255,255,255,0.12)',
//   },
//   monthDateBubbleSelected: {
//     backgroundColor: WHITE,
//   },
//   monthDateText: {
//     color: WHITE,
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   monthDateTextGrey: {
//     color: 'rgba(255,255,255,0.35)',
//   },
//   monthDateTextSelected: {
//     color: GREEN,
//     fontWeight: '800',
//   },
//   monthDotIndicator: {
//     position: 'absolute',
//     bottom: 3,
//     width: 4,
//     height: 4,
//     borderRadius: 2,
//     backgroundColor: WHITE,
//   },

//   body: {
//     flex: 1,
//     paddingTop: 16,
//     paddingHorizontal: 16,
//   },
//   goalsCount: {
//     fontSize: 16,
//     fontWeight: '700',
//     color: '#2E7D32',
//     marginBottom: 12,
//   },
// });
















// import React, { useEffect, useRef, useState } from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   TouchableOpacity,
//   StyleSheet,
//   Dimensions,
//   StatusBar,
//   Platform,
//   PanResponder,
// } from 'react-native';

// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

// const { width: SCREEN_WIDTH } = Dimensions.get('window');
// const GREEN = '#4CAF50';
// const GREEN_DARK = '#388E3C';
// const WHITE = '#FFFFFF';

// const WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
// const monIndex = (jsDay) => (jsDay === 0 ? 6 : jsDay - 1);

// const buildMonthGrid = (year, month) => {
//   const firstDay = new Date(year, month, 1).getDay();
//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   const prevMonthDays = new Date(year, month, 0).getDate();
//   const leadingBlanks = monIndex(firstDay);
//   const cells = [];
//   for (let i = leadingBlanks - 1; i >= 0; i--)
//     cells.push({ date: prevMonthDays - i, currentMonth: false, month: month - 1 });
//   for (let d = 1; d <= daysInMonth; d++)
//     cells.push({ date: d, currentMonth: true, month });
//   let nextDay = 1;
//   while (cells.length % 7 !== 0)
//     cells.push({ date: nextDay++, currentMonth: false, month: month + 1 });
//   return cells;
// };

// const buildWeekStrip = (year, month) => {
//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   return Array.from({ length: daysInMonth }, (_, i) => {
//     const d = new Date(year, month, i + 1);
//     return { id: String(i + 1), day: WEEKDAY_LABELS[monIndex(d.getDay())], date: i + 1 };
//   });
// };

// const MONTH_NAMES = [
//   'January','February','March','April','May','June',
//   'July','August','September','October','November','December',
// ];
// const WEEKDAY_SHORT = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

// const GreenCalendar = () => {
//   const today = new Date();

//   const [selectedDate, setSelectedDate] = useState(today.getDate());
//   const [viewMode, setViewMode] = useState('week');

//   // Track displayed year+month separately so we can navigate months freely
//   const [displayYear, setDisplayYear] = useState(today.getFullYear());
//   const [displayMonth, setDisplayMonth] = useState(today.getMonth());

//   const weekDates = buildWeekStrip(displayYear, displayMonth);
//   const monthGrid = buildMonthGrid(displayYear, displayMonth);
//   const flatListRef = useRef(null);

//   useEffect(() => {
//     if (viewMode === 'week') {
//       const timer = setTimeout(() => {
//         flatListRef.current?.scrollToIndex({
//           index: today.getDate() - 1,
//           animated: true,
//           viewPosition: 0.5,
//         });
//       }, 300);
//       return () => clearTimeout(timer);
//     }
//   }, [viewMode, displayMonth]);

//   const selectedDateObj = new Date(displayYear, displayMonth, selectedDate);
//   const dateLabel = `${WEEKDAY_SHORT[selectedDateObj.getDay()]}, ${MONTH_NAMES[displayMonth].slice(0, 3)} ${selectedDate}`;
//   const toggleView = () => setViewMode(v => (v === 'week' ? 'month' : 'week'));





//   const goToPrevMonth = () => {
//   setDisplayMonth(m => {
//     const newMonth = m === 0 ? 11 : m - 1;
//     if (m === 0) setDisplayYear(y => y - 1);  // ← year update inside
//     return newMonth;
//   });
//   setSelectedDate(1);
// };

// const goToNextMonth = () => {
//   setDisplayMonth(m => {
//     const newMonth = m === 11 ? 0 : m + 1;
//     if (m === 11) setDisplayYear(y => y + 1); // ← year update inside
//     return newMonth;
//   });
//   setSelectedDate(1);
// };

  
//   const panResponder = useRef(
//     PanResponder.create({
//       // Let the gesture system know we want to try capturing horizontal moves
//       onMoveShouldSetPanResponder: (_, g) =>
//         Math.abs(g.dx) > Math.abs(g.dy) && Math.abs(g.dx) > 15,
//       onPanResponderRelease: (_, g) => {
//         if (g.dx < -50) goToNextMonth();   // swipe LEFT  → next month
//         else if (g.dx > 50) goToPrevMonth(); // swipe RIGHT → prev month
//       },
//     })
//   ).current;

  

//   const renderWeekItem = ({ item }) => {
//     const isSelected = selectedDate === item.date;
//     const isToday =
//       item.date === today.getDate() &&
//       displayMonth === today.getMonth() &&
//       displayYear === today.getFullYear();
//     return (
//       <TouchableOpacity
//         style={styles.weekCell}
//         onPress={() => setSelectedDate(item.date)}
//         activeOpacity={0.75}
//       >
//         <Text style={[styles.weekDayLabel, isSelected && styles.weekDayLabelSelected]}>
//           {item.day}
//         </Text>
//         <View style={[styles.weekDateBubble, isSelected && styles.weekDateBubbleSelected]}>
//           <Text style={[styles.weekDateText, isSelected && styles.weekDateTextSelected]}>
//             {item.date}
//           </Text>
//           {isToday && !isSelected && <View style={styles.dotIndicator} />}
//         </View>
//       </TouchableOpacity>
//     );
//   };

//   const renderMonthGrid = () => (
//     // Attach panResponder to the grid so swipes are captured here
//     <View style={styles.monthGrid} {...panResponder.panHandlers}>
//       <View style={styles.monthHeaderRow}>
//         {WEEKDAY_LABELS.map(d => (
//           <Text key={d} style={styles.monthHeaderLabel}>{d}</Text>
//         ))}
//       </View>
//       <View style={styles.monthCells}>
//         {monthGrid.map((cell, idx) => {
//           const isSelected = cell.currentMonth && cell.date === selectedDate;
//           const isToday =
//             cell.currentMonth &&
//             cell.date === today.getDate() &&
//             displayMonth === today.getMonth() &&
//             displayYear === today.getFullYear();
//           return (
//             <TouchableOpacity
//               key={idx}
//               style={styles.monthCell}
//               onPress={() => cell.currentMonth && setSelectedDate(cell.date)}
//               activeOpacity={0.7}
//             >
//               <View style={[styles.monthDateBubble, isSelected && styles.monthDateBubbleSelected]}>
//                 <Text style={[
//                   styles.monthDateText,
//                   !cell.currentMonth && styles.monthDateTextGrey,
//                   isSelected && styles.monthDateTextSelected,
//                 ]}>
//                   {cell.date}
//                 </Text>
//                 {isToday && !isSelected && <View style={styles.monthDotIndicator} />}
//               </View>
//             </TouchableOpacity>
//           );
//         })}
//       </View>
//     </View>
//   );

//   return (
//     <View style={styles.header}>
//       <StatusBar backgroundColor={GREEN} barStyle="light-content" />

//       <View style={styles.topBar}>
//         <TouchableOpacity style={styles.dateTitleRow} onPress={toggleView} activeOpacity={0.8}>
//           <Text style={styles.dateTitle}>{dateLabel}</Text>
//           <MaterialIcons
//             name={viewMode === 'week' ? 'keyboard-arrow-down' : 'keyboard-arrow-up'}
//             size={16}
//             color={WHITE}
//           />
//         </TouchableOpacity>
//       </View>

//       {viewMode === 'week' ? (
//         <FlatList
//           ref={flatListRef}
//           horizontal
//           data={weekDates}
//           keyExtractor={item => item.id}
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={styles.weekStrip}
//           getItemLayout={(_, index) => ({ length: 56, offset: 56 * index, index })}
//           renderItem={renderWeekItem}
//         />
//       ) : (
//         renderMonthGrid()
//       )}
//     </View>
//   );
// };

// export default GreenCalendar;

// // ── All styles unchanged from your original ───────────────────────────────────
// const styles = StyleSheet.create({
//   header: {
//     backgroundColor: GREEN,
//     paddingTop: Platform.OS === 'android' ? 36 : 52,
//     paddingHorizontal: 16,
//     shadowColor: GREEN_DARK,
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.35,
//     shadowRadius: 10,
//     bottom: 15,
//   },
//   topBar: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 18,
//     justifyContent: 'center',
//   },
//   dateTitleRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//   },
//   dateTitle: {
//     color: WHITE,
//     fontSize: 16,
//     fontWeight: '700',
//     letterSpacing: 0.3,
//   },
//   weekStrip: {
//     paddingBottom: 25,
//   },
//   weekCell: {
//     width: 48,
//     marginHorizontal: 4,
//     alignItems: 'center',
//   },
//   weekDayLabel: {
//     color: 'rgba(255,255,255,0.75)',
//     fontSize: 12,
//     marginBottom: 6,
//     fontWeight: '500',
//   },
//   weekDayLabelSelected: {
//     color: WHITE,
//     fontWeight: '700',
//   },
//   weekDateBubble: {
//     width: 38,
//     height: 38,
//     borderRadius: 12,
//     backgroundColor: 'rgba(255,255,255,0.18)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   weekDateBubbleSelected: {
//     backgroundColor: WHITE,
//   },
//   weekDateText: {
//     color: WHITE,
//     fontSize: 16,
//     fontWeight: '700',
//   },
//   weekDateTextSelected: {
//     color: GREEN,
//   },
//   dotIndicator: {
//     position: 'absolute',
//     bottom: 4,
//     width: 5,
//     height: 5,
//     borderRadius: 3,
//     backgroundColor: WHITE,
//   },
//   monthGrid: {
//     marginBottom: 14,
//   },
//   monthHeaderRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     marginBottom: 8,
//   },
//   monthHeaderLabel: {
//     color: 'rgba(255,255,255,0.8)',
//     fontSize: 12,
//     fontWeight: '600',
//     width: (SCREEN_WIDTH - 32) / 7,
//     textAlign: 'center',
//   },
//   monthCells: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//   },
//   monthCell: {
//     width: (SCREEN_WIDTH - 32) / 7,
//     height: 42,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   monthDateBubble: {
//     width: 34,
//     height: 34,
//     borderRadius: 17,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255,255,255,0.12)',
//   },
//   monthDateBubbleSelected: {
//     backgroundColor: WHITE,
//   },
//   monthDateText: {
//     color: WHITE,
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   monthDateTextGrey: {
//     color: 'rgba(255,255,255,0.35)',
//   },
//   monthDateTextSelected: {
//     color: GREEN,
//     fontWeight: '800',
//   },
//   monthDotIndicator: {
//     position: 'absolute',
//     bottom: 3,
//     width: 4,
//     height: 4,
//     borderRadius: 2,
//     backgroundColor: WHITE,
//   },
// });
















// import React, { useEffect, useRef, useState } from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   TouchableOpacity,
//   StyleSheet,
//   Dimensions,
//   StatusBar,
//   Platform,
//   PanResponder,
//   Animated,
// } from 'react-native';

// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

// const { width: SCREEN_WIDTH } = Dimensions.get('window');
// const GREEN = '#4CAF50';
// const GREEN_DARK = '#388E3C';
// const WHITE = '#FFFFFF';

// const WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
// const monIndex = (jsDay) => (jsDay === 0 ? 6 : jsDay - 1);

// const buildMonthGrid = (year, month) => {
//   const firstDay = new Date(year, month, 1).getDay();
//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   const prevMonthDays = new Date(year, month, 0).getDate();
//   const leadingBlanks = monIndex(firstDay);
//   const cells = [];
//   for (let i = leadingBlanks - 1; i >= 0; i--)
//     cells.push({ date: prevMonthDays - i, currentMonth: false, month: month - 1 });
//   for (let d = 1; d <= daysInMonth; d++)
//     cells.push({ date: d, currentMonth: true, month });
//   let nextDay = 1;
//   while (cells.length % 7 !== 0)
//     cells.push({ date: nextDay++, currentMonth: false, month: month + 1 });
//   return cells;
// };

// const buildWeekStrip = (year, month) => {
//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   return Array.from({ length: daysInMonth }, (_, i) => {
//     const d = new Date(year, month, i + 1);
//     return { id: String(i + 1), day: WEEKDAY_LABELS[monIndex(d.getDay())], date: i + 1 };
//   });
// };

// const MONTH_NAMES = [
//   'January','February','March','April','May','June',
//   'July','August','September','October','November','December',
// ];
// const WEEKDAY_SHORT = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

// const GreenCalendar = () => {
//   const today = new Date();

//   const [selectedDate, setSelectedDate] = useState(today.getDate());
//   const [viewMode, setViewMode] = useState('week');
//   const [displayYear, setDisplayYear] = useState(today.getFullYear());
//   const [displayMonth, setDisplayMonth] = useState(today.getMonth());

//   const weekDates = buildWeekStrip(displayYear, displayMonth);
//   const monthGrid = buildMonthGrid(displayYear, displayMonth);
//   const flatListRef = useRef(null);

 
//   const slideAnim = useRef(new Animated.Value(0)).current;
//   const isAnimating = useRef(false);

  
//   const displayMonthRef = useRef(displayMonth);
//   const displayYearRef  = useRef(displayYear);
//   useEffect(() => { displayMonthRef.current = displayMonth; }, [displayMonth]);
//   useEffect(() => { displayYearRef.current  = displayYear;  }, [displayYear]);

//   useEffect(() => {
//     if (viewMode === 'week') {
//       const timer = setTimeout(() => {
//         flatListRef.current?.scrollToIndex({
//           index: today.getDate() - 1,
//           animated: true,
//           viewPosition: 0.5,
//         });
//       }, 300);
//       return () => clearTimeout(timer);
//     }
//   }, [viewMode, displayMonth]);

//   const selectedDateObj = new Date(displayYear, displayMonth, selectedDate);
//   const dateLabel = `${WEEKDAY_SHORT[selectedDateObj.getDay()]}, ${MONTH_NAMES[displayMonth].slice(0, 3)} ${selectedDate}`;
//   const toggleView = () => setViewMode(v => (v === 'week' ? 'month' : 'week'));

  
//   const navigateMonth = (direction) => {
//     // direction: -1 = prev, +1 = next
//     if (isAnimating.current) return;
//     isAnimating.current = true;

//     const toValue = direction === 1 ? -SCREEN_WIDTH : SCREEN_WIDTH;

//     Animated.timing(slideAnim, {
//       toValue,
//       duration: 100,
//       useNativeDriver: true,
//     }).start(() => {
      
//       slideAnim.setValue(-toValue);

      
//       const m = displayMonthRef.current;
//       const y = displayYearRef.current;
//       if (direction === 1) {
        
//         const newMonth = m === 11 ? 0  : m + 1;
//         const newYear  = m === 11 ? y + 1 : y;
//         setDisplayMonth(newMonth);
//         setDisplayYear(newYear);
//       } else {
//         // prev month
//         const newMonth = m === 0 ? 11 : m - 1;
//         const newYear  = m === 0  ? y - 1 : y;
//         setDisplayMonth(newMonth);
//         setDisplayYear(newYear);
//       }
//       setSelectedDate(1);

//       // Slide back to centre
//       Animated.timing(slideAnim, {
//         toValue: 0,
//         duration:200,
//         useNativeDriver: true,
//       }).start(() => {
//         isAnimating.current = false;
//       });
//     });
//   };


//   const panResponder = useRef(
//     PanResponder.create({
//       onMoveShouldSetPanResponder: (_, g) =>
//         Math.abs(g.dx) > Math.abs(g.dy) && Math.abs(g.dx) > 10,

      
//       onPanResponderMove: (_, g) => {
//         if (!isAnimating.current) slideAnim.setValue(g.dx);
//       },

//       onPanResponderRelease: (_, g) => {
//         if (isAnimating.current) return;

//         const THRESHOLD = SCREEN_WIDTH * 0.25; // 25% of screen width

//         if (g.dx < -THRESHOLD) {
//           navigateMonth(1);   // next
//         } else if (g.dx > THRESHOLD) {
//           navigateMonth(-1);  // prev
//         } else {
//           // Not enough — bounce back
//           Animated.spring(slideAnim, {
//             toValue: 0,
//             useNativeDriver: true,
//             bounciness: 8,
//           }).start();
//         }
//       },

//       onPanResponderTerminate: () => {
//         // Snap back if gesture stolen
//         Animated.spring(slideAnim, {
//           toValue: 0,
//           useNativeDriver: true,
//         }).start(() => { isAnimating.current = false; });
//       },
//     })
//   ).current;


//   const renderWeekItem = ({ item }) => {
//     const isSelected = selectedDate === item.date;
//     const isToday =
//       item.date === today.getDate() &&
//       displayMonth === today.getMonth() &&
//       displayYear === today.getFullYear();
//     return (
//       <TouchableOpacity
//         style={styles.weekCell}
//         onPress={() => setSelectedDate(item.date)}
//         activeOpacity={0.75}
//       >
//         <Text style={[styles.weekDayLabel, isSelected && styles.weekDayLabelSelected]}>
//           {item.day}
//         </Text>
//         <View style={[styles.weekDateBubble, isSelected && styles.weekDateBubbleSelected]}>
//           <Text style={[styles.weekDateText, isSelected && styles.weekDateTextSelected]}>
//             {item.date}
//           </Text>
//           {isToday && !isSelected && <View style={styles.dotIndicator} />}
//         </View>
//       </TouchableOpacity>
//     );
//   };

//   const renderMonthGrid = () => (
//     <Animated.View
//       style={[styles.monthGrid, { transform: [{ translateX: slideAnim }] }]}
//       {...panResponder.panHandlers}
//     >
//       <View style={styles.monthHeaderRow}>
//         {WEEKDAY_LABELS.map(d => (
//           <Text key={d} style={styles.monthHeaderLabel}>{d}</Text>
//         ))}
//       </View>
//       <View style={styles.monthCells}>
//         {monthGrid.map((cell, idx) => {
//           const isSelected = cell.currentMonth && cell.date === selectedDate;
//           const isToday =
//             cell.currentMonth &&
//             cell.date === today.getDate() &&
//             displayMonth === today.getMonth() &&
//             displayYear === today.getFullYear();
//           return (
//             <TouchableOpacity
//               key={idx}
//               style={styles.monthCell}
//               onPress={() => cell.currentMonth && setSelectedDate(cell.date)}
//               activeOpacity={0.7}
//             >
//               <View style={[styles.monthDateBubble, isSelected && styles.monthDateBubbleSelected]}>
//                 <Text style={[
//                   styles.monthDateText,
//                   !cell.currentMonth && styles.monthDateTextGrey,
//                   isSelected && styles.monthDateTextSelected,
//                 ]}>
//                   {cell.date}
//                 </Text>
//                 {isToday && !isSelected && <View style={styles.monthDotIndicator} />}
//               </View>
//             </TouchableOpacity>
//           );
//         })}
//       </View>
//     </Animated.View>
//   );

//   return (
//     <View style={styles.header}>
//       <StatusBar backgroundColor={GREEN} barStyle="light-content" />

//       <View style={styles.topBar}>
//         <TouchableOpacity style={styles.dateTitleRow} onPress={toggleView} activeOpacity={0.8}>
//           <Text style={styles.dateTitle}>{dateLabel}</Text>
//           <MaterialIcons
//             name={viewMode === 'week' ? 'keyboard-arrow-down' : 'keyboard-arrow-up'}
//             size={16}
//             color={WHITE}
//           />
//         </TouchableOpacity>
//       </View>

//       {viewMode === 'week' ? (
//         <FlatList
//           ref={flatListRef}
//           horizontal
//           data={weekDates}
//           keyExtractor={item => item.id}
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={styles.weekStrip}
//           getItemLayout={(_, index) => ({ length: 56, offset: 56 * index, index })}
//           renderItem={renderWeekItem}
//         />
//       ) : (
//         renderMonthGrid()
//       )}
//     </View>
//   );
// };

// export default GreenCalendar;

// const styles = StyleSheet.create({
//   header: {
//     backgroundColor: GREEN,
//     paddingTop: Platform.OS === 'android' ? 36 : 52,
//     paddingHorizontal: 16,
//     shadowColor: GREEN_DARK,
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.35,
//     shadowRadius: 10,
//     bottom: 15,
//     overflow: 'hidden', // clips grid when sliding off-screen
//   },
//   topBar: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 18,
//     justifyContent: 'center',
//   },
//   dateTitleRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//   },
//   dateTitle: {
//     color: WHITE,
//     fontSize: 16,
//     fontWeight: '700',
//     letterSpacing: 0.3,
//   },
//   weekStrip: {
//     paddingBottom: 25,
//   },
//   weekCell: {
//     width: 48,
//     marginHorizontal: 4,
//     alignItems: 'center',
//   },
//   weekDayLabel: {
//     color: 'rgba(255,255,255,0.75)',
//     fontSize: 12,
//     marginBottom: 6,
//     fontWeight: '500',
//   },
//   weekDayLabelSelected: {
//     color: WHITE,
//     fontWeight: '700',
//   },
//   weekDateBubble: {
//     width: 38,
//     height: 38,
//     borderRadius: 12,
//     backgroundColor: 'rgba(255,255,255,0.18)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   weekDateBubbleSelected: {
//     backgroundColor: WHITE,
//   },
//   weekDateText: {
//     color: WHITE,
//     fontSize: 16,
//     fontWeight: '700',
//   },
//   weekDateTextSelected: {
//     color: GREEN,
//   },
//   dotIndicator: {
//     position: 'absolute',
//     bottom: 4,
//     width: 5,
//     height: 5,
//     borderRadius: 3,
//     backgroundColor: WHITE,
//   },
//   monthGrid: {
//     marginBottom: 14,
//   },
//   monthHeaderRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     marginBottom: 8,
//   },
//   monthHeaderLabel: {
//     color: 'rgba(255,255,255,0.8)',
//     fontSize: 12,
//     fontWeight: '600',
//     width: (SCREEN_WIDTH - 32) / 7,
//     textAlign: 'center',
//   },
//   monthCells: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//   },
//   monthCell: {
//     width: (SCREEN_WIDTH - 32) / 7,
//     height: 42,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   monthDateBubble: {
//     width: 34,
//     height: 34,
//     borderRadius: 17,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255,255,255,0.12)',
//   },
//   monthDateBubbleSelected: {
//     backgroundColor: WHITE,
//   },
//   monthDateText: {
//     color: WHITE,
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   monthDateTextGrey: {
//     color: 'rgba(255,255,255,0.35)',
//   },
//   monthDateTextSelected: {
//     color: GREEN,
//     fontWeight: '800',
//   },
//   monthDotIndicator: {
//     position: 'absolute',
//     bottom: 3,
//     width: 4,
//     height: 4,
//     borderRadius: 2,
//     backgroundColor: WHITE,
//   },
// });
























// import React, { useEffect, useRef, useState } from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   TouchableOpacity,
//   StyleSheet,
//   Dimensions,
//   StatusBar,
//   Platform,
//   PanResponder,
//   Animated,
// } from 'react-native';

// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

// const { width: SCREEN_WIDTH } = Dimensions.get('window');
// const GREEN = '#4CAF50';
// const GREEN_DARK = '#388E3C';
// const WHITE = '#FFFFFF';

// const WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
// const monIndex = (jsDay) => (jsDay === 0 ? 6 : jsDay - 1);

// const buildMonthGrid = (year, month) => {
//   const firstDay = new Date(year, month, 1).getDay();
//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   const prevMonthDays = new Date(year, month, 0).getDate();
//   const leadingBlanks = monIndex(firstDay);
//   const cells = [];
//   for (let i = leadingBlanks - 1; i >= 0; i--)
//     cells.push({ date: prevMonthDays - i, currentMonth: false, month: month - 1 });
//   for (let d = 1; d <= daysInMonth; d++)
//     cells.push({ date: d, currentMonth: true, month });
//   let nextDay = 1;
//   while (cells.length % 7 !== 0)
//     cells.push({ date: nextDay++, currentMonth: false, month: month + 1 });
//   return cells;
// };

// const buildWeekStrip = (year, month) => {
//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   return Array.from({ length: daysInMonth }, (_, i) => {
//     const d = new Date(year, month, i + 1);
//     return { id: String(i + 1), day: WEEKDAY_LABELS[monIndex(d.getDay())], date: i + 1 };
//   });
// };

// const MONTH_NAMES = [
//   'January','February','March','April','May','June',
//   'July','August','September','October','November','December',
// ];
// const WEEKDAY_SHORT = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

// // Heights for the two calendar modes (approx)
// const WEEK_CONTENT_HEIGHT  = 80;   // FlatList row height
// const MONTH_CONTENT_HEIGHT = 310;  // 6 rows × 42 + header

// const GreenCalendar = () => {
//   const today = new Date();

//   const [selectedDate, setSelectedDate]   = useState(today.getDate());
//   const [viewMode, setViewMode]           = useState('week');
//   const [displayYear, setDisplayYear]     = useState(today.getFullYear());
//   const [displayMonth, setDisplayMonth]   = useState(today.getMonth());

//   const weekDates = buildWeekStrip(displayYear, displayMonth);
//   const monthGrid = buildMonthGrid(displayYear, displayMonth);
//   const flatListRef = useRef(null);

//   // ── Slide animation (month swipe, unchanged) ─────────────────────────
//   const slideAnim    = useRef(new Animated.Value(0)).current;
//   const isAnimating  = useRef(false);

//   const displayMonthRef = useRef(displayMonth);
//   const displayYearRef  = useRef(displayYear);
//   useEffect(() => { displayMonthRef.current = displayMonth; }, [displayMonth]);
//   useEffect(() => { displayYearRef.current  = displayYear;  }, [displayYear]);

//   // ── Expand/collapse animation ────────────────────────────────────────
//   // animHeight drives the clipping container height
//   const animHeight   = useRef(new Animated.Value(WEEK_CONTENT_HEIGHT)).current;
//   const viewModeRef  = useRef('week');   // always fresh for panResponder

//   const expandCalendar = () => {
//     viewModeRef.current = 'month';
//     setViewMode('month');
//     Animated.spring(animHeight, {
//       toValue: MONTH_CONTENT_HEIGHT,
//       useNativeDriver: false,   // height cannot use native driver
//       bounciness: 4,
//       speed: 14,
//     }).start();
//   };

//   const collapseCalendar = () => {
//     Animated.spring(animHeight, {
//       toValue: WEEK_CONTENT_HEIGHT,
//       useNativeDriver: false,
//       bounciness: 4,
//       speed: 14,
//     }).start(() => {
//       viewModeRef.current = 'week';
//       setViewMode('week');
//     });
//   };

//   // ── Drag-handle PanResponder ─────────────────────────────────────────
//   const handlePan = useRef(
//     PanResponder.create({
//       onStartShouldSetPanResponder: () => true,
//       onMoveShouldSetPanResponder:  (_, g) =>
//         Math.abs(g.dy) > Math.abs(g.dx) && Math.abs(g.dy) > 5,

//       onPanResponderMove: (_, g) => {
//         if (viewModeRef.current === 'week') {
//           // dragging down: grow from week height
//           const next = Math.min(
//             MONTH_CONTENT_HEIGHT,
//             Math.max(WEEK_CONTENT_HEIGHT, WEEK_CONTENT_HEIGHT + g.dy)
//           );
//           animHeight.setValue(next);
//         } else {
//           // dragging up: shrink from month height
//           const next = Math.max(
//             WEEK_CONTENT_HEIGHT,
//             Math.min(MONTH_CONTENT_HEIGHT, MONTH_CONTENT_HEIGHT + g.dy)
//           );
//           animHeight.setValue(next);
//         }
//       },

//       onPanResponderRelease: (_, g) => {
//         const MID = (WEEK_CONTENT_HEIGHT + MONTH_CONTENT_HEIGHT) / 2;
//         // get current animated value
//         animHeight.stopAnimation(current => {
//           if (current > MID) {
//             expandCalendar();
//           } else {
//             collapseCalendar();
//           }
//         });
//       },
//     })
//   ).current;

//   // ─────────────────────────────────────────────────────────────────────

//   useEffect(() => {
//     if (viewMode === 'week') {
//       const timer = setTimeout(() => {
//         flatListRef.current?.scrollToIndex({
//           index: today.getDate() - 1,
//           animated: true,
//           viewPosition: 0.5,
//         });
//       }, 300);
//       return () => clearTimeout(timer);
//     }
//   }, [viewMode, displayMonth]);

//   const selectedDateObj = new Date(displayYear, displayMonth, selectedDate);
//   const dateLabel = `${WEEKDAY_SHORT[selectedDateObj.getDay()]}, ${MONTH_NAMES[displayMonth].slice(0, 3)} ${selectedDate}`;

//   // Title tap still toggles (unchanged behaviour)
//   const toggleView = () => {
//     if (viewModeRef.current === 'week') expandCalendar();
//     else collapseCalendar();
//   };

//   // ── Month swipe navigation (all unchanged) ───────────────────────────
//   const navigateMonth = (direction) => {
//     if (isAnimating.current) return;
//     isAnimating.current = true;
//     const toValue = direction === 1 ? -SCREEN_WIDTH : SCREEN_WIDTH;
//     Animated.timing(slideAnim, {
//       toValue,
//       duration: 100,
//       useNativeDriver: true,
//     }).start(() => {
//       slideAnim.setValue(-toValue);
//       const m = displayMonthRef.current;
//       const y = displayYearRef.current;
//       if (direction === 1) {
//         const newMonth = m === 11 ? 0   : m + 1;
//         const newYear  = m === 11 ? y+1 : y;
//         setDisplayMonth(newMonth);
//         setDisplayYear(newYear);
//       } else {
//         const newMonth = m === 0 ? 11  : m - 1;
//         const newYear  = m === 0 ? y-1 : y;
//         setDisplayMonth(newMonth);
//         setDisplayYear(newYear);
//       }
//       setSelectedDate(1);
//       Animated.timing(slideAnim, {
//         toValue: 0,
//         duration: 200,
//         useNativeDriver: true,
//       }).start(() => { isAnimating.current = false; });
//     });
//   };

//   const swipePan = useRef(
//     PanResponder.create({
//       onMoveShouldSetPanResponder: (_, g) =>
//         Math.abs(g.dx) > Math.abs(g.dy) && Math.abs(g.dx) > 10,
//       onPanResponderMove: (_, g) => {
//         if (!isAnimating.current) slideAnim.setValue(g.dx);
//       },
//       onPanResponderRelease: (_, g) => {
//         if (isAnimating.current) return;
//         const THRESHOLD = SCREEN_WIDTH * 0.25;
//         if      (g.dx < -THRESHOLD) navigateMonth(1);
//         else if (g.dx >  THRESHOLD) navigateMonth(-1);
//         else Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true, bounciness: 8 }).start();
//       },
//       onPanResponderTerminate: () => {
//         Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true })
//           .start(() => { isAnimating.current = false; });
//       },
//     })
//   ).current;

//   // ─────────────────────────────────────────────────────────────────────

//   const renderWeekItem = ({ item }) => {
//     const isSelected = selectedDate === item.date;
//     const isToday =
//       item.date === today.getDate() &&
//       displayMonth === today.getMonth() &&
//       displayYear  === today.getFullYear();
//     return (
//       <TouchableOpacity
//         style={styles.weekCell}
//         onPress={() => setSelectedDate(item.date)}
//         activeOpacity={0.75}
//       >
//         <Text style={[styles.weekDayLabel, isSelected && styles.weekDayLabelSelected]}>
//           {item.day}
//         </Text>
//         <View style={[styles.weekDateBubble, isSelected && styles.weekDateBubbleSelected]}>
//           <Text style={[styles.weekDateText, isSelected && styles.weekDateTextSelected]}>
//             {item.date}
//           </Text>
//           {isToday && !isSelected && <View style={styles.dotIndicator} />}
//         </View>
//       </TouchableOpacity>
//     );
//   };

//   const renderMonthGrid = () => (
//     <Animated.View
//       style={[styles.monthGrid, { transform: [{ translateX: slideAnim }] }]}
//       {...swipePan.panHandlers}
//     >
//       <View style={styles.monthHeaderRow}>
//         {WEEKDAY_LABELS.map(d => (
//           <Text key={d} style={styles.monthHeaderLabel}>{d}</Text>
//         ))}
//       </View>
//       <View style={styles.monthCells}>
//         {monthGrid.map((cell, idx) => {
//           const isSelected = cell.currentMonth && cell.date === selectedDate;
//           const isToday =
//             cell.currentMonth &&
//             cell.date === today.getDate() &&
//             displayMonth === today.getMonth() &&
//             displayYear  === today.getFullYear();
//           return (
//             <TouchableOpacity
//               key={idx}
//               style={styles.monthCell}
//               onPress={() => cell.currentMonth && setSelectedDate(cell.date)}
//               activeOpacity={0.7}
//             >
//               <View style={[styles.monthDateBubble, isSelected && styles.monthDateBubbleSelected]}>
//                 <Text style={[
//                   styles.monthDateText,
//                   !cell.currentMonth && styles.monthDateTextGrey,
//                   isSelected && styles.monthDateTextSelected,
//                 ]}>
//                   {cell.date}
//                 </Text>
//                 {isToday && !isSelected && <View style={styles.monthDotIndicator} />}
//               </View>
//             </TouchableOpacity>
//           );
//         })}
//       </View>
//     </Animated.View>
//   );

//   return (
//     <View style={styles.header}>
//       <StatusBar backgroundColor={GREEN} barStyle="light-content" />

//       {/* Title row — unchanged */}
//       <View style={styles.topBar}>
//         <TouchableOpacity style={styles.dateTitleRow} onPress={toggleView} activeOpacity={0.8}>
//           <Text style={styles.dateTitle}>{dateLabel}</Text>
//           <MaterialIcons
//             name={viewMode === 'week' ? 'keyboard-arrow-down' : 'keyboard-arrow-up'}
//             size={16}
//             color={WHITE}
//           />
//         </TouchableOpacity>
//       </View>

//       {/* Animated clipping container */}
//       <Animated.View style={{ height: animHeight, overflow: 'hidden' }}>
//         {viewMode === 'week' ? (
//           <FlatList
//             ref={flatListRef}
//             horizontal
//             data={weekDates}
//             keyExtractor={item => item.id}
//             showsHorizontalScrollIndicator={false}
//             contentContainerStyle={styles.weekStrip}
//             getItemLayout={(_, index) => ({ length: 56, offset: 56 * index, index })}
//             renderItem={renderWeekItem}
//           />
//         ) : (
//           renderMonthGrid()
//         )}
//       </Animated.View>

//       {/* ── Drag handle ── */}
//       <View style={styles.dragHandleWrapper} {...handlePan.panHandlers}>
//         <View style={styles.dragHandle} />
//       </View>
//     </View>
//   );
// };

// export default GreenCalendar;

// const styles = StyleSheet.create({
//   header: {
//     backgroundColor: GREEN,
//     paddingTop: Platform.OS === 'android' ? 36 : 52,
//     paddingHorizontal: 16,
//     shadowColor: GREEN_DARK,
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.35,
//     shadowRadius: 10,
//     bottom: 15,
//     overflow: 'hidden',
//   },
//   topBar: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 18,
//     justifyContent: 'center',
//   },
//   dateTitleRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//   },
//   dateTitle: {
//     color: WHITE,
//     fontSize: 16,
//     fontWeight: '700',
//     letterSpacing: 0.3,
//   },

//   // ── Drag handle ──────────────────────────────────────────────────────
//   dragHandleWrapper: {
//     alignItems: 'center',
//     // paddingVertical: 10,   // big touch target

//     paddingBottom:10
//   },
//   dragHandle: {
//     width: 40,
//     height: 4,
//     borderRadius: 2,
//     backgroundColor: 'rgba(255,255,255,0.7)',
//   },

//   weekStrip: {
//     paddingBottom: 10,
//   },
//   weekCell: {
//     width: 48,
//     marginHorizontal: 4,
//     alignItems: 'center',
//   },
//   weekDayLabel: {
//     color: 'rgba(255,255,255,0.75)',
//     fontSize: 12,
//     marginBottom: 6,
//     fontWeight: '500',
//   },
//   weekDayLabelSelected: {
//     color: WHITE,
//     fontWeight: '700',
//   },
//   weekDateBubble: {
//     width: 38,
//     height: 38,
//     borderRadius: 12,
//     backgroundColor: 'rgba(255,255,255,0.18)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   weekDateBubbleSelected: {
//     backgroundColor: WHITE,
//   },
//   weekDateText: {
//     color: WHITE,
//     fontSize: 16,
//     fontWeight: '700',
//   },
//   weekDateTextSelected: {
//     color: GREEN,
//   },
//   dotIndicator: {
//     position: 'absolute',
//     bottom: 4,
//     width: 5,
//     height: 5,
//     borderRadius: 3,
//     backgroundColor: WHITE,
//   },
//   monthGrid: {
//     marginBottom: 14,
//   },
//   monthHeaderRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     marginBottom: 8,
//   },
//   monthHeaderLabel: {
//     color: 'rgba(255,255,255,0.8)',
//     fontSize: 12,
//     fontWeight: '600',
//     width: (SCREEN_WIDTH - 32) / 7,
//     textAlign: 'center',
//   },
//   monthCells: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//   },
//   monthCell: {
//     width: (SCREEN_WIDTH - 32) / 7,
//     height: 42,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   monthDateBubble: {
//     width: 34,
//     height: 34,
//     borderRadius: 17,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255,255,255,0.12)',
//   },
//   monthDateBubbleSelected: {
//     backgroundColor: WHITE,
//   },
//   monthDateText: {
//     color: WHITE,
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   monthDateTextGrey: {
//     color: 'rgba(255,255,255,0.35)',
//   },
//   monthDateTextSelected: {
//     color: GREEN,
//     fontWeight: '800',
//   },
//   monthDotIndicator: {
//     position: 'absolute',
//     bottom: 3,
//     width: 4,
//     height: 4,
//     borderRadius: 2,
//     backgroundColor: WHITE,
//   },
// });














//LATEST WORKING FINE

// import React, { useEffect, useRef, useState } from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   TouchableOpacity,
//   StyleSheet,
//   Dimensions,
//   StatusBar,
//   Platform,
//   PanResponder,
//   Animated,
// } from 'react-native';

// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

// const { width: SCREEN_WIDTH } = Dimensions.get('window');
// const GREEN = '#4CAF50';
// const GREEN_DARK = '#388E3C';
// const WHITE = '#FFFFFF';

// const WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
// const monIndex = (jsDay) => (jsDay === 0 ? 6 : jsDay - 1);

// const buildMonthGrid = (year, month) => {
//   const firstDay = new Date(year, month, 1).getDay();
//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   const prevMonthDays = new Date(year, month, 0).getDate();
//   const leadingBlanks = monIndex(firstDay);
//   const cells = [];
//   for (let i = leadingBlanks - 1; i >= 0; i--)
//     cells.push({ date: prevMonthDays - i, currentMonth: false, month: month - 1 });
//   for (let d = 1; d <= daysInMonth; d++)
//     cells.push({ date: d, currentMonth: true, month });
//   let nextDay = 1;
//   while (cells.length % 7 !== 0)
//     cells.push({ date: nextDay++, currentMonth: false, month: month + 1 });
//   return cells;
// };

// const buildWeekStrip = (year, month) => {
//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   return Array.from({ length: daysInMonth }, (_, i) => {
//     const d = new Date(year, month, i + 1);
//     return { id: String(i + 1), day: WEEKDAY_LABELS[monIndex(d.getDay())], date: i + 1 };
//   });
// };

// const MONTH_NAMES = [
//   'January','February','March','April','May','June',
//   'July','August','September','October','November','December',
// ];
// const WEEKDAY_SHORT = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

// const GreenCalendar = () => {
//   const today = new Date();

//   const [selectedDate, setSelectedDate] = useState(today.getDate());
//   const [viewMode, setViewMode]         = useState('week');
//   const [displayYear, setDisplayYear]   = useState(today.getFullYear());
//   const [displayMonth, setDisplayMonth] = useState(today.getMonth());

//   const weekDates = buildWeekStrip(displayYear, displayMonth);
//   const monthGrid = buildMonthGrid(displayYear, displayMonth);
//   const flatListRef = useRef(null);

//   // ── Slide animation (month swipe, unchanged) ─────────────────────────
//   const slideAnim   = useRef(new Animated.Value(0)).current;
//   const isAnimating = useRef(false);

//   const displayMonthRef = useRef(displayMonth);
//   const displayYearRef  = useRef(displayYear);
//   useEffect(() => { displayMonthRef.current = displayMonth; }, [displayMonth]);
//   useEffect(() => { displayYearRef.current  = displayYear;  }, [displayYear]);

//   // ── NEW: measured heights + animHeight ───────────────────────────────
//   const weekHeightRef  = useRef(0);
//   const monthHeightRef = useRef(0);
//   const animHeight     = useRef(new Animated.Value(0)).current;
//   const viewModeRef    = useRef('week');

//   const expandCalendar = () => {
//     const target = monthHeightRef.current;
//     if (!target) return;
//     viewModeRef.current = 'month';
//     setViewMode('month');
//     Animated.spring(animHeight, {
//       toValue: target,
//       useNativeDriver: false,
//       bounciness: 4,
//       speed: 14,
//     }).start();
//   };

//   const collapseCalendar = () => {
//     const target = weekHeightRef.current;
//     if (!target) return;
//     Animated.spring(animHeight, {
//       toValue: target,
//       useNativeDriver: false,
//       bounciness: 4,
//       speed: 14,
//     }).start(() => {
//       viewModeRef.current = 'week';
//       setViewMode('week');
//     });
//   };

//   // ── NEW: drag handle pan responder ───────────────────────────────────
//   const handlePan = useRef(
//     PanResponder.create({
//       onStartShouldSetPanResponder: () => true,
//       onMoveShouldSetPanResponder: (_, g) =>
//         Math.abs(g.dy) > Math.abs(g.dx) && Math.abs(g.dy) > 5,
//       onPanResponderMove: (_, g) => {
//         const wh = weekHeightRef.current;
//         const mh = monthHeightRef.current;
//         if (!wh || !mh) return;
//         if (viewModeRef.current === 'week') {
//           animHeight.setValue(Math.min(mh, Math.max(wh, wh + g.dy)));
//         } else {
//           animHeight.setValue(Math.max(wh, Math.min(mh, mh + g.dy)));
//         }
//       },
//       onPanResponderRelease: () => {
//         const wh = weekHeightRef.current;
//         const mh = monthHeightRef.current;
//         if (!wh || !mh) return;
//         animHeight.stopAnimation(current => {
//           if (current > (wh + mh) / 2) expandCalendar();
//           else collapseCalendar();
//         });
//       },
//     })
//   ).current;
//   // ─────────────────────────────────────────────────────────────────────

//   useEffect(() => {
//     if (viewMode === 'week') {
//       const timer = setTimeout(() => {
//         flatListRef.current?.scrollToIndex({
//           index: today.getDate() - 1,
//           animated: true,
//           viewPosition: 0.5,
//         });
//       }, 300);
//       return () => clearTimeout(timer);
//     }
//   }, [viewMode, displayMonth]);

//   const selectedDateObj = new Date(displayYear, displayMonth, selectedDate);
//   const dateLabel = `${WEEKDAY_SHORT[selectedDateObj.getDay()]}, ${MONTH_NAMES[displayMonth].slice(0, 3)} ${selectedDate}`;

//   // ── toggleView now uses expand/collapse instead of direct setViewMode ─
//   const toggleView = () => {
//     if (viewModeRef.current === 'week') expandCalendar();
//     else collapseCalendar();
//   };

//   // ── Month swipe navigation (unchanged) ───────────────────────────────
//   const navigateMonth = (direction) => {
//     if (isAnimating.current) return;
//     isAnimating.current = true;
//     const toValue = direction === 1 ? -SCREEN_WIDTH : SCREEN_WIDTH;
//     Animated.timing(slideAnim, {
//       toValue,
//       duration: 100,
//       useNativeDriver: true,
//     }).start(() => {
//       slideAnim.setValue(-toValue);
//       const m = displayMonthRef.current;
//       const y = displayYearRef.current;
//       if (direction === 1) {
//         const newMonth = m === 11 ? 0   : m + 1;
//         const newYear  = m === 11 ? y+1 : y;
//         setDisplayMonth(newMonth);
//         setDisplayYear(newYear);
//       } else {
//         const newMonth = m === 0 ? 11  : m - 1;
//         const newYear  = m === 0 ? y-1 : y;
//         setDisplayMonth(newMonth);
//         setDisplayYear(newYear);
//       }
//       setSelectedDate(1);
//       Animated.timing(slideAnim, {
//         toValue: 0,
//         duration: 200,
//         useNativeDriver: true,
//       }).start(() => { isAnimating.current = false; });
//     });
//   };

//   const swipePan = useRef(
//     PanResponder.create({
//       onMoveShouldSetPanResponder: (_, g) =>
//         Math.abs(g.dx) > Math.abs(g.dy) && Math.abs(g.dx) > 10,
//       onPanResponderMove: (_, g) => {
//         if (!isAnimating.current) slideAnim.setValue(g.dx);
//       },
//       onPanResponderRelease: (_, g) => {
//         if (isAnimating.current) return;
//         const THRESHOLD = SCREEN_WIDTH * 0.25;
//         if      (g.dx < -THRESHOLD) navigateMonth(1);
//         else if (g.dx >  THRESHOLD) navigateMonth(-1);
//         else Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true, bounciness: 8 }).start();
//       },
//       onPanResponderTerminate: () => {
//         Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true })
//           .start(() => { isAnimating.current = false; });
//       },
//     })
//   ).current;

//   // ─────────────────────────────────────────────────────────────────────

//   const renderWeekItem = ({ item }) => {
//     const isSelected = selectedDate === item.date;
//     const isToday =
//       item.date === today.getDate() &&
//       displayMonth === today.getMonth() &&
//       displayYear  === today.getFullYear();
//     return (
//       <TouchableOpacity
//         style={styles.weekCell}
//         onPress={() => setSelectedDate(item.date)}
//         activeOpacity={0.75}
//       >
//         <Text style={[styles.weekDayLabel, isSelected && styles.weekDayLabelSelected]}>
//           {item.day}
//         </Text>
//         <View style={[styles.weekDateBubble, isSelected && styles.weekDateBubbleSelected]}>
//           <Text style={[styles.weekDateText, isSelected && styles.weekDateTextSelected]}>
//             {item.date}
//           </Text>
//           {isToday && !isSelected && <View style={styles.dotIndicator} />}
//         </View>
//       </TouchableOpacity>
//     );
//   };

//   // renderMonthGrid — IDENTICAL to your original, just wrapped in Animated.View
//   const renderMonthGrid = () => (
//     <Animated.View
//       style={[styles.monthGrid, { transform: [{ translateX: slideAnim }] }]}
//       {...swipePan.panHandlers}
//     >
//       <View style={styles.monthHeaderRow}>
//         {WEEKDAY_LABELS.map(d => (
//           <Text key={d} style={styles.monthHeaderLabel}>{d}</Text>
//         ))}
//       </View>
//       <View style={styles.monthCells}>
//         {monthGrid.map((cell, idx) => {
//           const isSelected = cell.currentMonth && cell.date === selectedDate;
//           const isToday =
//             cell.currentMonth &&
//             cell.date === today.getDate() &&
//             displayMonth === today.getMonth() &&
//             displayYear  === today.getFullYear();
//           return (
//             <TouchableOpacity
//               key={idx}
//               style={styles.monthCell}
//               onPress={() => cell.currentMonth && setSelectedDate(cell.date)}
//               activeOpacity={0.7}
//             >
//               <View style={[styles.monthDateBubble, isSelected && styles.monthDateBubbleSelected]}>
//                 <Text style={[
//                   styles.monthDateText,
//                   !cell.currentMonth && styles.monthDateTextGrey,
//                   isSelected && styles.monthDateTextSelected,
//                 ]}>
//                   {cell.date}
//                 </Text>
//                 {isToday && !isSelected && <View style={styles.monthDotIndicator} />}
//               </View>
//             </TouchableOpacity>
//           );
//         })}
//       </View>
//     </Animated.View>
//   );

//   return (
//     <View style={styles.header}>
//       <StatusBar backgroundColor={GREEN} barStyle="light-content" />

//       {/* Title row — UNCHANGED */}
//       <View style={styles.topBar}>
//         <TouchableOpacity style={styles.dateTitleRow} onPress={toggleView} activeOpacity={0.8}>
//           <Text style={styles.dateTitle}>{dateLabel}</Text>
//           <MaterialIcons
//             name={viewMode === 'week' ? 'keyboard-arrow-down' : 'keyboard-arrow-up'}
//             size={16}
//             color={WHITE}
//           />
//         </TouchableOpacity>
//       </View>

//       {/*
//         NEW: invisible off-screen views to measure real heights.
//         position:'absolute' + top:9999 = never visible, never affects layout.
//         onLayout fires once and stores the height in a ref.
//       */}
//       {/* Measure week height */}
//       <View
//         pointerEvents="none"
//         style={styles.measureView}
//         onLayout={e => {
//           const h = e.nativeEvent.layout.height;
//           if (h > 0 && weekHeightRef.current === 0) {
//             weekHeightRef.current = h;
//             animHeight.setValue(h); // initialise animHeight to real week height
//           }
//         }}
//       >
//         <FlatList
//           horizontal
//           data={weekDates}
//           keyExtractor={item => item.id}
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={styles.weekStrip}
//           getItemLayout={(_, index) => ({ length: 56, offset: 56 * index, index })}
//           renderItem={renderWeekItem}
//           scrollEnabled={false}
//         />
//       </View>

//       {/* Measure month height */}
//       <View
//         pointerEvents="none"
//         style={styles.measureView}
//         onLayout={e => {
//           const h = e.nativeEvent.layout.height;
//           if (h > 0 && monthHeightRef.current === 0) {
//             monthHeightRef.current = h;
//           }
//         }}
//       >
//         {renderMonthGrid()}
//       </View>

//       {/*
//         Animated clipping container — only height changes, content is
//         exactly the same ternary as your original code.
//       */}
//       <Animated.View style={{ height: animHeight, overflow: 'hidden' }}>
//         {viewMode === 'week' ? (
//           <FlatList
//             ref={flatListRef}
//             horizontal
//             data={weekDates}
//             keyExtractor={item => item.id}
//             showsHorizontalScrollIndicator={false}
//             contentContainerStyle={styles.weekStrip}
//             getItemLayout={(_, index) => ({ length: 56, offset: 56 * index, index })}
//             renderItem={renderWeekItem}
//           />
//         ) : (
//           renderMonthGrid()
//         )}
//       </Animated.View>

//       {/* NEW: drag handle — white pill at bottom */}
//       <View style={styles.dragHandleWrapper} {...handlePan.panHandlers}>
//         <View style={styles.dragHandle} />
//       </View>
//     </View>
//   );
// };

// export default GreenCalendar;

// // ── Styles — your original styles, two new ones added at bottom ───────────────
// const styles = StyleSheet.create({
//   header: {
//     backgroundColor: GREEN,
//     paddingTop: Platform.OS === 'android' ? 36 : 52,
//     paddingHorizontal: 16,
//     shadowColor: GREEN_DARK,
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.35,
//     shadowRadius: 10,
//     bottom: 15,
//     overflow: 'hidden',
//   },
//   topBar: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 18,
//     justifyContent: 'center',
//   },
//   dateTitleRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//   },
//   dateTitle: {
//     color: WHITE,
//     fontSize: 16,
//     fontWeight: '700',
//     letterSpacing: 0.3,
//   },
//   weekStrip: {
//     paddingBottom: 25,
//   },
//   weekCell: {
//     width: 48,
//     marginHorizontal: 4,
//     alignItems: 'center',
//   },
//   weekDayLabel: {
//     color: 'rgba(255,255,255,0.75)',
//     fontSize: 12,
//     marginBottom: 6,
//     fontWeight: '500',
//   },
//   weekDayLabelSelected: {
//     color: WHITE,
//     fontWeight: '700',
//   },
//   weekDateBubble: {
//     width: 38,
//     height: 38,
//     borderRadius: 12,
//     backgroundColor: 'rgba(255,255,255,0.18)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   weekDateBubbleSelected: {
//     backgroundColor: WHITE,
//   },
//   weekDateText: {
//     color: WHITE,
//     fontSize: 16,
//     fontWeight: '700',
//   },
//   weekDateTextSelected: {
//     color: GREEN,
//   },
//   dotIndicator: {
//     position: 'absolute',
//     bottom: 4,
//     width: 5,
//     height: 5,
//     borderRadius: 3,
//     backgroundColor: WHITE,
//   },
//   monthGrid: {
//     marginBottom: 14,
//   },
//   monthHeaderRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     marginBottom: 8,
//   },
//   monthHeaderLabel: {
//     color: 'rgba(255,255,255,0.8)',
//     fontSize: 12,
//     fontWeight: '600',
//     width: (SCREEN_WIDTH - 32) / 7,
//     textAlign: 'center',
//   },
//   monthCells: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//   },
//   monthCell: {
//     width: (SCREEN_WIDTH - 32) / 7,
//     height: 42,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   monthDateBubble: {
//     width: 34,
//     height: 34,
//     borderRadius: 17,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255,255,255,0.12)',
//   },
//   monthDateBubbleSelected: {
//     backgroundColor: WHITE,
//   },
//   monthDateText: {
//     color: WHITE,
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   monthDateTextGrey: {
//     color: 'rgba(255,255,255,0.35)',
//   },
//   monthDateTextSelected: {
//     color: GREEN,
//     fontWeight: '800',
//   },
//   monthDotIndicator: {
//     position: 'absolute',
//     bottom: 3,
//     width: 4,
//     height: 4,
//     borderRadius: 2,
//     backgroundColor: WHITE,
//   },

//   // ── NEW styles only ───────────────────────────────────────────────────
//   measureView: {
//     position: 'absolute',
//     opacity: 0,
//     left: 16,
//     right: 16,
//     top: 9999,
//   },
//   dragHandleWrapper: {
//     alignItems: 'center',
//     paddingVertical: 10,
//   },
//   dragHandle: {
//     width: 40,
//     height: 4,
//     borderRadius: 2,
//     backgroundColor: 'rgba(255,255,255,0.7)',
//     bottom: 8
//   },
// });










// BETTER THEN ALL ABOVE

// import React, { useEffect, useRef, useState } from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   TouchableOpacity,
//   StyleSheet,
//   Dimensions,
//   StatusBar,
//   Platform,
//   PanResponder,
//   Animated,
// } from 'react-native';

// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

// const { width: SCREEN_WIDTH } = Dimensions.get('window');
// const GREEN = '#4CAF50';
// const GREEN_DARK = '#388E3C';
// const WHITE = '#FFFFFF';

// const WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
// const monIndex = (jsDay) => (jsDay === 0 ? 6 : jsDay - 1);

// const buildMonthGrid = (year, month) => {
//   const firstDay = new Date(year, month, 1).getDay();
//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   const prevMonthDays = new Date(year, month, 0).getDate();
//   const leadingBlanks = monIndex(firstDay);
//   const cells = [];
//   for (let i = leadingBlanks - 1; i >= 0; i--)
//     cells.push({ date: prevMonthDays - i, currentMonth: false, month: month - 1 });
//   for (let d = 1; d <= daysInMonth; d++)
//     cells.push({ date: d, currentMonth: true, month });
//   let nextDay = 1;
//   while (cells.length % 7 !== 0)
//     cells.push({ date: nextDay++, currentMonth: false, month: month + 1 });
//   return cells;
// };

// const buildWeekStrip = (year, month) => {
//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   return Array.from({ length: daysInMonth }, (_, i) => {
//     const d = new Date(year, month, i + 1);
//     return { id: String(i + 1), day: WEEKDAY_LABELS[monIndex(d.getDay())], date: i + 1 };
//   });
// };

// const MONTH_NAMES = [
//   'January','February','March','April','May','June',
//   'July','August','September','October','November','December',
// ];
// const WEEKDAY_SHORT = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

// const GreenCalendar = () => {
//   const today = new Date();

//   const [selectedDate, setSelectedDate] = useState(today.getDate());
//   const [viewMode, setViewMode]         = useState('week'); // only used for arrow icon + FlatList ref scroll
//   const [displayYear, setDisplayYear]   = useState(today.getFullYear());
//   const [displayMonth, setDisplayMonth] = useState(today.getMonth());

//   const weekDates = buildWeekStrip(displayYear, displayMonth);
//   const monthGrid = buildMonthGrid(displayYear, displayMonth);
//   const flatListRef = useRef(null);

//   // ── Slide animation (month swipe, unchanged) ─────────────────────────
//   const slideAnim   = useRef(new Animated.Value(0)).current;
//   const isAnimating = useRef(false);

//   const displayMonthRef = useRef(displayMonth);
//   const displayYearRef  = useRef(displayYear);
//   useEffect(() => { displayMonthRef.current = displayMonth; }, [displayMonth]);
//   useEffect(() => { displayYearRef.current  = displayYear;  }, [displayYear]);

//   // ── Heights + animHeight ─────────────────────────────────────────────
//   const weekHeightRef  = useRef(0);
//   const monthHeightRef = useRef(0);
//   const animHeight     = useRef(new Animated.Value(0)).current;
//   const viewModeRef    = useRef('week');

//   // ── Animated opacity values — purely on UI thread, zero React renders ─
//   // weekOpacity:  1 = week visible,  0 = hidden
//   // monthOpacity: 1 = month visible, 0 = hidden
//   const weekOpacity  = useRef(new Animated.Value(1)).current;
//   const monthOpacity = useRef(new Animated.Value(0)).current;

//   // ── Expand ────────────────────────────────────────────────────────────
//   const expandCalendar = () => {
//     const target = monthHeightRef.current;
//     if (!target) return;
//     viewModeRef.current = 'month';
//     setViewMode('month'); // only to flip the arrow icon

//     // fade week out, fade month in — no React render involved
//     weekOpacity.setValue(0);
//     monthOpacity.setValue(1);

//     Animated.spring(animHeight, {
//       toValue: target,
//       useNativeDriver: false,
//       bounciness: 4,
//       speed: 14,
//     }).start();
//   };

//   // ── Collapse ──────────────────────────────────────────────────────────
//   const collapseCalendar = () => {
//     const target = weekHeightRef.current;
//     if (!target) return;
//     viewModeRef.current = 'week';
//     setViewMode('week'); // only to flip the arrow icon

//     // swap opacity BEFORE animation — purely Animated, zero React render
//     weekOpacity.setValue(1);
//     monthOpacity.setValue(0);

//     Animated.spring(animHeight, {
//       toValue: target,
//       useNativeDriver: false,
//       bounciness: 4,
//       speed: 14,
//     }).start();
//   };

//   // ── Drag handle PanResponder ──────────────────────────────────────────
//   const handlePan = useRef(
//     PanResponder.create({
//       onStartShouldSetPanResponder: () => true,
//       onMoveShouldSetPanResponder: (_, g) =>
//         Math.abs(g.dy) > Math.abs(g.dx) && Math.abs(g.dy) > 5,
//       onPanResponderMove: (_, g) => {
//         const wh = weekHeightRef.current;
//         const mh = monthHeightRef.current;
//         if (!wh || !mh) return;
//         if (viewModeRef.current === 'week') {
//           const next = Math.min(mh, Math.max(wh, wh + g.dy));
//           animHeight.setValue(next);
//           // fade month in progressively as user drags down
//           monthOpacity.setValue((next - wh) / (mh - wh));
//           weekOpacity.setValue(1 - (next - wh) / (mh - wh));
//         } else {
//           const next = Math.max(wh, Math.min(mh, mh + g.dy));
//           animHeight.setValue(next);
//           // fade month out progressively as user drags up
//           monthOpacity.setValue((next - wh) / (mh - wh));
//           weekOpacity.setValue(1 - (next - wh) / (mh - wh));
//         }
//       },
//       onPanResponderRelease: () => {
//         const wh = weekHeightRef.current;
//         const mh = monthHeightRef.current;
//         if (!wh || !mh) return;
//         animHeight.stopAnimation(current => {
//           if (current > (wh + mh) / 2) expandCalendar();
//           else collapseCalendar();
//         });
//       },
//     })
//   ).current;

//   // ─────────────────────────────────────────────────────────────────────

//   useEffect(() => {
//     if (viewMode === 'week') {
//       const timer = setTimeout(() => {
//         flatListRef.current?.scrollToIndex({
//           index: today.getDate() - 1,
//           animated: true,
//           viewPosition: 0.5,
//         });
//       }, 300);
//       return () => clearTimeout(timer);
//     }
//   }, [viewMode, displayMonth]);

//   const selectedDateObj = new Date(displayYear, displayMonth, selectedDate);
//   const dateLabel = `${WEEKDAY_SHORT[selectedDateObj.getDay()]}, ${MONTH_NAMES[displayMonth].slice(0, 3)} ${selectedDate}`;

//   const toggleView = () => {
//     if (viewModeRef.current === 'week') expandCalendar();
//     else collapseCalendar();
//   };

//   // ── Month swipe navigation (unchanged) ───────────────────────────────
//   const navigateMonth = (direction) => {
//     if (isAnimating.current) return;
//     isAnimating.current = true;
//     const toValue = direction === 1 ? -SCREEN_WIDTH : SCREEN_WIDTH;
//     Animated.timing(slideAnim, {
//       toValue,
//       duration: 100,
//       useNativeDriver: true,
//     }).start(() => {
//       slideAnim.setValue(-toValue);
//       const m = displayMonthRef.current;
//       const y = displayYearRef.current;
//       if (direction === 1) {
//         const newMonth = m === 11 ? 0   : m + 1;
//         const newYear  = m === 11 ? y+1 : y;
//         setDisplayMonth(newMonth);
//         setDisplayYear(newYear);
//       } else {
//         const newMonth = m === 0 ? 11  : m - 1;
//         const newYear  = m === 0 ? y-1 : y;
//         setDisplayMonth(newMonth);
//         setDisplayYear(newYear);
//       }
//       setSelectedDate(1);
//       Animated.timing(slideAnim, {
//         toValue: 0,
//         duration: 200,
//         useNativeDriver: true,
//       }).start(() => { isAnimating.current = false; });
//     });
//   };

//   const swipePan = useRef(
//     PanResponder.create({
//       onMoveShouldSetPanResponder: (_, g) =>
//         Math.abs(g.dx) > Math.abs(g.dy) && Math.abs(g.dx) > 10,
//       onPanResponderMove: (_, g) => {
//         if (!isAnimating.current) slideAnim.setValue(g.dx);
//       },
//       onPanResponderRelease: (_, g) => {
//         if (isAnimating.current) return;
//         const THRESHOLD = SCREEN_WIDTH * 0.25;
//         if      (g.dx < -THRESHOLD) navigateMonth(1);
//         else if (g.dx >  THRESHOLD) navigateMonth(-1);
//         else Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true, bounciness: 8 }).start();
//       },
//       onPanResponderTerminate: () => {
//         Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true })
//           .start(() => { isAnimating.current = false; });
//       },
//     })
//   ).current;

//   // ─────────────────────────────────────────────────────────────────────

//   const renderWeekItem = ({ item }) => {
//     const isSelected = selectedDate === item.date;
//     const isToday =
//       item.date === today.getDate() &&
//       displayMonth === today.getMonth() &&
//       displayYear  === today.getFullYear();
//     return (
//       <TouchableOpacity
//         style={styles.weekCell}
//         onPress={() => setSelectedDate(item.date)}
//         activeOpacity={0.75}
//       >
//         <Text style={[styles.weekDayLabel, isSelected && styles.weekDayLabelSelected]}>
//           {item.day}
//         </Text>
//         <View style={[styles.weekDateBubble, isSelected && styles.weekDateBubbleSelected]}>
//           <Text style={[styles.weekDateText, isSelected && styles.weekDateTextSelected]}>
//             {item.date}
//           </Text>
//           {isToday && !isSelected && <View style={styles.dotIndicator} />}
//         </View>
//       </TouchableOpacity>
//     );
//   };

//   const renderMonthGrid = () => (
//     <Animated.View
//       style={[styles.monthGrid, { transform: [{ translateX: slideAnim }] }]}
//       {...swipePan.panHandlers}
//     >
//       <View style={styles.monthHeaderRow}>
//         {WEEKDAY_LABELS.map(d => (
//           <Text key={d} style={styles.monthHeaderLabel}>{d}</Text>
//         ))}
//       </View>
//       <View style={styles.monthCells}>
//         {monthGrid.map((cell, idx) => {
//           const isSelected = cell.currentMonth && cell.date === selectedDate;
//           const isToday =
//             cell.currentMonth &&
//             cell.date === today.getDate() &&
//             displayMonth === today.getMonth() &&
//             displayYear  === today.getFullYear();
//           return (
//             <TouchableOpacity
//               key={idx}
//               style={styles.monthCell}
//               onPress={() => cell.currentMonth && setSelectedDate(cell.date)}
//               activeOpacity={0.7}
//             >
//               <View style={[styles.monthDateBubble, isSelected && styles.monthDateBubbleSelected]}>
//                 <Text style={[
//                   styles.monthDateText,
//                   !cell.currentMonth && styles.monthDateTextGrey,
//                   isSelected && styles.monthDateTextSelected,
//                 ]}>
//                   {cell.date}
//                 </Text>
//                 {isToday && !isSelected && <View style={styles.monthDotIndicator} />}
//               </View>
//             </TouchableOpacity>
//           );
//         })}
//       </View>
//     </Animated.View>
//   );

//   return (
//     <View style={styles.header}>
//       <StatusBar backgroundColor={GREEN} barStyle="light-content" />

//       {/* Title row — unchanged */}
//       <View style={styles.topBar}>
//         <TouchableOpacity style={styles.dateTitleRow} onPress={toggleView} activeOpacity={0.8}>
//           <Text style={styles.dateTitle}>{dateLabel}</Text>
//           <MaterialIcons
//             name={viewMode === 'week' ? 'keyboard-arrow-down' : 'keyboard-arrow-up'}
//             size={16}
//             color={WHITE}
//           />
//         </TouchableOpacity>
//       </View>

//       {/* Hidden measure views */}
//       <View pointerEvents="none" style={styles.measureView}
//         onLayout={e => {
//           const h = e.nativeEvent.layout.height;
//           if (h > 0 && weekHeightRef.current === 0) {
//             weekHeightRef.current = h;
//             animHeight.setValue(h);
//           }
//         }}
//       >
//         <FlatList
//           horizontal data={weekDates} keyExtractor={item => item.id}
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={styles.weekStrip}
//           getItemLayout={(_, index) => ({ length: 56, offset: 56 * index, index })}
//           renderItem={renderWeekItem} scrollEnabled={false}
//         />
//       </View>
//       <View pointerEvents="none" style={styles.measureView}
//         onLayout={e => {
//           const h = e.nativeEvent.layout.height;
//           if (h > 0 && monthHeightRef.current === 0) {
//             monthHeightRef.current = h;
//           }
//         }}
//       >
//         {renderMonthGrid()}
//       </View>

//       {/*
//         Both views ALWAYS in the tree.
//         Opacity is driven by Animated.Value — pure UI thread, zero React renders.
//         pointerEvents still uses viewMode state (only updates after animation done)
//         so taps only work on the visible view.
//       */}
//       <Animated.View style={{ height: animHeight, overflow: 'hidden' }}>

//         {/* Week strip */}
//         <Animated.View style={{ opacity: weekOpacity }}
//           pointerEvents={viewModeRef.current === 'week' ? 'auto' : 'none'}
//         >
//           <FlatList
//             ref={flatListRef}
//             horizontal
//             data={weekDates}
//             keyExtractor={item => item.id}
//             showsHorizontalScrollIndicator={false}
//             contentContainerStyle={styles.weekStrip}
//             getItemLayout={(_, index) => ({ length: 56, offset: 56 * index, index })}
//             renderItem={renderWeekItem}
//           />
//         </Animated.View>

//         {/* Month grid */}
//         <Animated.View
//           style={[StyleSheet.absoluteFill, { opacity: monthOpacity }]}
//           pointerEvents={viewModeRef.current === 'month' ? 'auto' : 'none'}
//         >
//           {renderMonthGrid()}
//         </Animated.View>

//       </Animated.View>

//       {/* Drag handle */}
//       <View style={styles.dragHandleWrapper} {...handlePan.panHandlers}>
//         <View style={styles.dragHandle} />
//       </View>
//     </View>
//   );
// };

// export default GreenCalendar;

// const styles = StyleSheet.create({
//   header: {
//     backgroundColor: GREEN,
//     paddingTop: Platform.OS === 'android' ? 36 : 52,
//     paddingHorizontal: 16,
//     shadowColor: GREEN_DARK,
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.35,
//     shadowRadius: 10,
//     bottom: 15,
//     overflow: 'hidden',
//   },
//   topBar: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 18,
//     justifyContent: 'center',
//   },
//   dateTitleRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//   },
//   dateTitle: {
//     color: WHITE,
//     fontSize: 16,
//     fontWeight: '700',
//     letterSpacing: 0.3,
//   },
//   weekStrip: {
//     paddingBottom: 25,
//   },
//   weekCell: {
//     width: 48,
//     marginHorizontal: 4,
//     alignItems: 'center',
//   },
//   weekDayLabel: {
//     color: 'rgba(255,255,255,0.75)',
//     fontSize: 12,
//     marginBottom: 6,
//     fontWeight: '500',
//   },
//   weekDayLabelSelected: {
//     color: WHITE,
//     fontWeight: '700',
//   },
//   weekDateBubble: {
//     width: 38,
//     height: 38,
//     borderRadius: 12,
//     backgroundColor: 'rgba(255,255,255,0.18)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   weekDateBubbleSelected: {
//     backgroundColor: WHITE,
//   },
//   weekDateText: {
//     color: WHITE,
//     fontSize: 16,
//     fontWeight: '700',
//   },
//   weekDateTextSelected: {
//     color: GREEN,
//   },
//   dotIndicator: {
//     position: 'absolute',
//     bottom: 4,
//     width: 5,
//     height: 5,
//     borderRadius: 3,
//     backgroundColor: WHITE,
//   },
//   monthGrid: {
//     marginBottom: 14,
//   },
//   monthHeaderRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     marginBottom: 8,
//   },
//   monthHeaderLabel: {
//     color: 'rgba(255,255,255,0.8)',
//     fontSize: 12,
//     fontWeight: '600',
//     width: (SCREEN_WIDTH - 32) / 7,
//     textAlign: 'center',
//   },
//   monthCells: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//   },
//   monthCell: {
//     width: (SCREEN_WIDTH - 32) / 7,
//     height: 42,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   monthDateBubble: {
//     width: 34,
//     height: 34,
//     borderRadius: 17,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255,255,255,0.12)',
//   },
//   monthDateBubbleSelected: {
//     backgroundColor: WHITE,
//   },
//   monthDateText: {
//     color: WHITE,
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   monthDateTextGrey: {
//     color: 'rgba(255,255,255,0.35)',
//   },
//   monthDateTextSelected: {
//     color: GREEN,
//     fontWeight: '800',
//   },
//   monthDotIndicator: {
//     position: 'absolute',
//     bottom: 3,
//     width: 4,
//     height: 4,
//     borderRadius: 2,
//     backgroundColor: WHITE,
//   },
//   measureView: {
//     position: 'absolute',
//     opacity: 0,
//     left: 16,
//     right: 16,
//     top: 9999,
//   },
//   dragHandleWrapper: {
//     alignItems: 'center',
//     paddingVertical: 10,
//   },
//   dragHandle: {
//     width: 40,
//     height: 4,
//     borderRadius: 2,
//     backgroundColor: 'rgba(255,255,255,0.7)',
//     bottom: 8,
//   },
// });

















// working best from above


// import React, { useEffect, useRef, useState } from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   TouchableOpacity,
//   StyleSheet,
//   Dimensions,
//   StatusBar,
//   Platform,
//   PanResponder,
//   Animated,
//   Easing,
// } from 'react-native';

// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import { Picker } from 'react-native-wheel-pick';

// const { width: SCREEN_WIDTH } = Dimensions.get('window');
// const GREEN      = '#4CAF50';
// const GREEN_DARK = '#388E3C';
// const WHITE      = '#FFFFFF';

// const WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
// const monIndex = (jsDay) => (jsDay === 0 ? 6 : jsDay - 1);

// const buildMonthGrid = (year, month) => {
//   const firstDay      = new Date(year, month, 1).getDay();
//   const daysInMonth   = new Date(year, month + 1, 0).getDate();
//   const prevMonthDays = new Date(year, month, 0).getDate();
//   const leadingBlanks = monIndex(firstDay);
//   const cells = [];
//   for (let i = leadingBlanks - 1; i >= 0; i--)
//     cells.push({ date: prevMonthDays - i, currentMonth: false, month: month - 1 });
//   for (let d = 1; d <= daysInMonth; d++)
//     cells.push({ date: d, currentMonth: true, month });
//   let nextDay = 1;
//   while (cells.length % 7 !== 0)
//     cells.push({ date: nextDay++, currentMonth: false, month: month + 1 });
//   return cells;
// };

// const buildWeekStrip = (year, month) => {
//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   return Array.from({ length: daysInMonth }, (_, i) => {
//     const d = new Date(year, month, i + 1);
//     return { id: String(i + 1), day: WEEKDAY_LABELS[monIndex(d.getDay())], date: i + 1 };
//   });
// };

// const MONTH_NAMES  = ['January','February','March','April','May','June','July','August','September','October','November','December'];
// const WEEKDAY_SHORT = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

// // Smooth easing used everywhere
// const EASE = Easing.out(Easing.cubic);

// const GreenCalendar = () => {
//   const today = new Date();

//   const [selectedDate, setSelectedDate] = useState(today.getDate());
//   const [viewMode, setViewMode]         = useState('week');
//   const [displayYear, setDisplayYear]   = useState(today.getFullYear());
//   const [displayMonth, setDisplayMonth] = useState(today.getMonth());

//   const weekDates = buildWeekStrip(displayYear, displayMonth);
//   const monthGrid = buildMonthGrid(displayYear, displayMonth);
//   const flatListRef = useRef(null);

//   const displayMonthRef = useRef(displayMonth);
//   const displayYearRef  = useRef(displayYear);
//   useEffect(() => { displayMonthRef.current = displayMonth; }, [displayMonth]);
//   useEffect(() => { displayYearRef.current  = displayYear;  }, [displayYear]);

  
//   const weekHeightRef  = useRef(0);
//   const monthHeightRef = useRef(0);
//   const animHeight     = useRef(new Animated.Value(0)).current;
//   const viewModeRef    = useRef('week');
//   const weekOpacity    = useRef(new Animated.Value(1)).current;
//   const monthOpacity   = useRef(new Animated.Value(0)).current;

//   const expandCalendar = () => {
//     const target = monthHeightRef.current;
//     if (!target) return;
//     viewModeRef.current = 'month';
//     setViewMode('month');
//     weekOpacity.setValue(0);
//     monthOpacity.setValue(1);
//     Animated.spring(animHeight, {
//       toValue: target,
//       useNativeDriver: false,
//       bounciness: 3,
//       speed: 16,
//     }).start();
//   };

//   const collapseCalendar = () => {
//     const target = weekHeightRef.current;
//     if (!target) return;
//     viewModeRef.current = 'week';
//     setViewMode('week');
//     weekOpacity.setValue(1);
//     monthOpacity.setValue(0);
//     Animated.spring(animHeight, {
//       toValue: target,
//       useNativeDriver: false,
//       bounciness: 3,
//       speed: 16,
//     }).start();
//   };

  
//   const handlePan = useRef(
//     PanResponder.create({
//       onStartShouldSetPanResponder: () => true,
//       onMoveShouldSetPanResponder: (_, g) =>
//         Math.abs(g.dy) > Math.abs(g.dx) && Math.abs(g.dy) > 5,
//       onPanResponderMove: (_, g) => {
//         const wh = weekHeightRef.current;
//         const mh = monthHeightRef.current;
//         if (!wh || !mh) return;
//         if (viewModeRef.current === 'week') {
//           const next = Math.min(mh, Math.max(wh, wh + g.dy));
//           const ratio = (next - wh) / (mh - wh);
//           animHeight.setValue(next);
//           monthOpacity.setValue(ratio);
//           weekOpacity.setValue(1 - ratio);
//         } else {
//           const next = Math.max(wh, Math.min(mh, mh + g.dy));
//           const ratio = (next - wh) / (mh - wh);
//           animHeight.setValue(next);
//           monthOpacity.setValue(ratio);
//           weekOpacity.setValue(1 - ratio);
//         }
//       },
//       onPanResponderRelease: () => {
//         const wh = weekHeightRef.current;
//         const mh = monthHeightRef.current;
//         if (!wh || !mh) return;
//         animHeight.stopAnimation(current => {
//           if (current > (wh + mh) / 2) expandCalendar();
//           else collapseCalendar();
//         });
//       },
//     })
//   ).current;

//   useEffect(() => {
//     if (viewMode === 'week') {
//       const timer = setTimeout(() => {
//         flatListRef.current?.scrollToIndex({
//           index: today.getDate() - 1,
//           animated: true,
//           viewPosition: 0.5,
//         });
//       }, 300);
//       return () => clearTimeout(timer);
//     }
//   }, [viewMode, displayMonth]);

//   const selectedDateObj = new Date(displayYear, displayMonth, selectedDate);
//   const dateLabel = `${WEEKDAY_SHORT[selectedDateObj.getDay()]}, ${MONTH_NAMES[displayMonth].slice(0, 3)} ${selectedDate}`;

//   const toggleView = () => {
//     if (viewModeRef.current === 'week') expandCalendar();
//     else collapseCalendar();
//   };

  
//   const slideAnim   = useRef(new Animated.Value(0)).current;
//   const gridOpacity = useRef(new Animated.Value(1)).current;
//   const isAnimating = useRef(false);

//   const navigateMonth = (direction) => {
//     if (isAnimating.current) return;
//     isAnimating.current = true;

//     const slideOut = direction === 1 ? -SCREEN_WIDTH * 0.3 : SCREEN_WIDTH * 0.3;

//     // Phase 1: slide + fade OUT current grid
//     Animated.parallel([
//       Animated.timing(slideAnim, {
//         toValue: slideOut,
//         duration: 180,
//         easing: EASE,
//         useNativeDriver: true,
//       }),
//       Animated.timing(gridOpacity, {
//         toValue: 0,
//         duration: 150,
//         easing: EASE,
//         useNativeDriver: true,
//       }),
//     ]).start(() => {
//       // Snap to opposite side instantly (invisible, opacity=0)
//       slideAnim.setValue(-slideOut);

//       // Update month state
//       const m = displayMonthRef.current;
//       const y = displayYearRef.current;
//       if (direction === 1) {
//         const newMonth = m === 11 ? 0   : m + 1;
//         const newYear  = m === 11 ? y+1 : y;
//         setDisplayMonth(newMonth);
//         setDisplayYear(newYear);
//       } else {
//         const newMonth = m === 0 ? 11  : m - 1;
//         const newYear  = m === 0 ? y-1 : y;
//         setDisplayMonth(newMonth);
//         setDisplayYear(newYear);
//       }
//       setSelectedDate(1);

//       // Phase 2: slide + fade IN new grid
//       Animated.parallel([
//         Animated.timing(slideAnim, {
//           toValue: 0,
//           duration: 220,
//           easing: EASE,
//           useNativeDriver: true,
//         }),
//         Animated.timing(gridOpacity, {
//           toValue: 1,
//           duration: 200,
//           easing: EASE,
//           useNativeDriver: true,
//         }),
//       ]).start(() => { isAnimating.current = false; });
//     });
//   };

  
//   const swipePan = useRef(
//     PanResponder.create({
//       onMoveShouldSetPanResponder: (_, g) =>
//         Math.abs(g.dx) > Math.abs(g.dy) && Math.abs(g.dx) > 10,

//       onPanResponderMove: (_, g) => {
//         if (isAnimating.current) return;
//         // Follow finger live
//         slideAnim.setValue(g.dx);
//         // Fade out proportionally to how far they've dragged
//         const fade = Math.max(0, 1 - Math.abs(g.dx) / (SCREEN_WIDTH * 0.5));
//         gridOpacity.setValue(fade);
//       },

//       onPanResponderRelease: (_, g) => {
//         if (isAnimating.current) return;
//         const THRESHOLD = SCREEN_WIDTH * 0.25;
//         if      (g.dx < -THRESHOLD) navigateMonth(1);
//         else if (g.dx >  THRESHOLD) navigateMonth(-1);
//         else {
//           // Snap back with fade restore
//           Animated.parallel([
//             Animated.spring(slideAnim, {
//               toValue: 0,
//               useNativeDriver: true,
//               bounciness: 6,
//               speed: 20,
//             }),
//             Animated.timing(gridOpacity, {
//               toValue: 1,
//               duration: 180,
//               easing: EASE,
//               useNativeDriver: true,
//             }),
//           ]).start();
//         }
//       },

//       onPanResponderTerminate: () => {
//         Animated.parallel([
//           Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true }),
//           Animated.timing(gridOpacity, { toValue: 1, duration: 150, useNativeDriver: true }),
//         ]).start(() => { isAnimating.current = false; });
//       },
//     })
//   ).current;

 
//   const renderWeekItem = ({ item }) => {
//     const isSelected = selectedDate === item.date;
//     const isToday =
//       item.date === today.getDate() &&
//       displayMonth === today.getMonth() &&
//       displayYear  === today.getFullYear();
//     return (
//       <TouchableOpacity
//         style={styles.weekCell}
//         onPress={() => setSelectedDate(item.date)}
//         activeOpacity={0.75}
//       >
//         <Text style={[styles.weekDayLabel, isSelected && styles.weekDayLabelSelected]}>
//           {item.day}
//         </Text>
//         <View style={[styles.weekDateBubble, isSelected && styles.weekDateBubbleSelected]}>
//           <Text style={[styles.weekDateText, isSelected && styles.weekDateTextSelected]}>
//             {item.date}
//           </Text>
//           {isToday && !isSelected && <View style={styles.dotIndicator} />}
//         </View>
//       </TouchableOpacity>
//     );
//   };

  
//   const renderMonthGrid = () => (
//     <Animated.View
//       style={[
//         styles.monthGrid,
//         {
//           transform: [{ translateX: slideAnim }],
//           opacity: gridOpacity,
//         },
//       ]}
//       {...swipePan.panHandlers}
//     >
//       <View style={styles.monthHeaderRow}>
//         {WEEKDAY_LABELS.map(d => (
//           <Text key={d} style={styles.monthHeaderLabel}>{d}</Text>
//         ))}
//       </View>
//       <View style={styles.monthCells}>
//         {monthGrid.map((cell, idx) => {
//           const isSelected = cell.currentMonth && cell.date === selectedDate;
//           const isToday =
//             cell.currentMonth &&
//             cell.date === today.getDate() &&
//             displayMonth === today.getMonth() &&
//             displayYear  === today.getFullYear();
//           return (
//             <TouchableOpacity
//               key={idx}
//               style={styles.monthCell}
//               onPress={() => cell.currentMonth && setSelectedDate(cell.date)}
//               activeOpacity={0.7}
//             >
//               <View style={[styles.monthDateBubble, isSelected && styles.monthDateBubbleSelected]}>
//                 <Text style={[
//                   styles.monthDateText,
//                   !cell.currentMonth && styles.monthDateTextGrey,
//                   isSelected && styles.monthDateTextSelected,
//                 ]}>
//                   {cell.date}
//                 </Text>
//                 {isToday && !isSelected && <View style={styles.monthDotIndicator} />}
//               </View>
//             </TouchableOpacity>
//           );
//         })}
//       </View>
//     </Animated.View>
//   );

//   return (
//     <View style={styles.header}>
//       <StatusBar backgroundColor={GREEN} barStyle="light-content" />

      
//       <View style={styles.topBar}>
        
          
//           <Text style={styles.dateTitle}>{dateLabel}</Text>
//           <MaterialIcons
//             name={viewMode === 'week' ? 'keyboard-arrow-down' : 'keyboard-arrow-up'}
//             size={16}
//             color={WHITE}
//             style={{paddingLeft: 5}}
//           />

          
       
//       </View>

      
//       <View pointerEvents="none" style={styles.measureView}
//         onLayout={e => {
//           const h = e.nativeEvent.layout.height;
//           if (h > 0 && weekHeightRef.current === 0) {
//             weekHeightRef.current = h;
//             animHeight.setValue(h);
//           }
//         }}
//       >
//         <FlatList
//           horizontal data={weekDates} keyExtractor={item => item.id}
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={styles.weekStrip}
//           getItemLayout={(_, index) => ({ length: 56, offset: 56 * index, index })}
//           renderItem={renderWeekItem} scrollEnabled={false}
//         />
//       </View>
//       <View pointerEvents="none" style={styles.measureView}
//         onLayout={e => {
//           const h = e.nativeEvent.layout.height;
//           if (h > 0 && monthHeightRef.current === 0) {
//             monthHeightRef.current = h;
//           }
//         }}
//       >
//         {renderMonthGrid()}
//       </View>

      
//       <Animated.View style={{ height: animHeight, overflow: 'hidden' }}>

        
//         <Animated.View
//           style={{ opacity: weekOpacity }}
//           pointerEvents={viewModeRef.current === 'week' ? 'auto' : 'none'}
//         >
//           <FlatList
//             ref={flatListRef}
//             horizontal
//             data={weekDates}
//             keyExtractor={item => item.id}
//             showsHorizontalScrollIndicator={false}
//             contentContainerStyle={styles.weekStrip}
//             getItemLayout={(_, index) => ({ length: 56, offset: 56 * index, index })}
//             renderItem={renderWeekItem}
//           />
//         </Animated.View>

       
//         <Animated.View
//           style={[StyleSheet.absoluteFill, { opacity: monthOpacity }]}
//           pointerEvents={viewModeRef.current === 'month' ? 'auto' : 'none'}
//         >
//           {renderMonthGrid()}
//         </Animated.View>

//       </Animated.View>

      
//       <View style={styles.dragHandleWrapper} {...handlePan.panHandlers}>
//         <View style={styles.dragHandle} />
//       </View>
//     </View>
//   );
// };

// export default GreenCalendar;

// const styles = StyleSheet.create({
//   header: {
//     backgroundColor: GREEN,
//     paddingTop: Platform.OS === 'android' ? 36 : 52,
//     paddingHorizontal: 16,
//     shadowColor: GREEN_DARK,
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.35,
//     shadowRadius: 10,
//     bottom: 15,
//     overflow: 'hidden',
//   },
//   topBar: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 18,
//     justifyContent: 'center',
//   },
//   dateTitleRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//   },
//   dateTitle: {
//     color: WHITE,
//     fontSize: 16,
//     fontWeight: '700',
//     letterSpacing: 0.3,
//   },
//   weekStrip: {
//     paddingBottom: 25,
//   },
//   weekCell: {
//     width: 48,
//     marginHorizontal: 4,
//     alignItems: 'center',
//   },
//   weekDayLabel: {
//     color: 'rgba(255,255,255,0.75)',
//     fontSize: 12,
//     marginBottom: 6,
//     fontWeight: '500',
//   },
//   weekDayLabelSelected: {
//     color: WHITE,
//     fontWeight: '700',
//   },
//   weekDateBubble: {
//     width: 38,
//     height: 38,
//     borderRadius: 12,
//     backgroundColor: 'rgba(255,255,255,0.18)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   weekDateBubbleSelected: {
//     backgroundColor: WHITE,
//   },
//   weekDateText: {
//     color: WHITE,
//     fontSize: 16,
//     fontWeight: '700',
//   },
//   weekDateTextSelected: {
//     color: GREEN,
//   },
//   dotIndicator: {
//     position: 'absolute',
//     bottom: 4,
//     width: 5,
//     height: 5,
//     borderRadius: 3,
//     backgroundColor: WHITE,
//   },
//   monthGrid: {
//     marginBottom: 14,
//   },
//   monthHeaderRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     marginBottom: 8,
//   },
//   monthHeaderLabel: {
//     color: 'rgba(255,255,255,0.8)',
//     fontSize: 12,
//     fontWeight: '600',
//     width: (SCREEN_WIDTH - 32) / 7,
//     textAlign: 'center',
//   },
//   monthCells: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//   },
//   monthCell: {
//     width: (SCREEN_WIDTH - 32) / 7,
//     height: 42,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   monthDateBubble: {
//     width: 34,
//     height: 34,
//     borderRadius: 17,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255,255,255,0.12)',
//   },
//   monthDateBubbleSelected: {
//     backgroundColor: WHITE,
//   },
//   monthDateText: {
//     color: WHITE,
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   monthDateTextGrey: {
//     color: 'rgba(255,255,255,0.35)',
//   },
//   monthDateTextSelected: {
//     color: GREEN,
//     fontWeight: '800',
//   },
//   monthDotIndicator: {
//     position: 'absolute',
//     bottom: 3,
//     width: 4,
//     height: 4,
//     borderRadius: 2,
//     backgroundColor: WHITE,
//   },
//   measureView: {
//     position: 'absolute',
//     opacity: 0,
//     left: 16,
//     right: 16,
//     top: 9999,
//   },
//   dragHandleWrapper: {
//     alignItems: 'center',
//     paddingVertical: 10,
//   },
//   dragHandle: {
//     width: 40,
//     height: 4,
//     borderRadius: 2,
//     backgroundColor: 'rgba(255,255,255,0.7)',
//     bottom: 8,
//   },
// });
















// import React, { useEffect, useRef, useState } from 'react';
// import {
//   View,
//   Text,
//   FlatList,
//   TouchableOpacity,
//   StyleSheet,
//   Dimensions,
//   StatusBar,
//   Platform,
//   PanResponder,
//   Animated,
//   Easing,
// } from 'react-native';

// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
// import MonthYearPicker from './MonthYearPicker';

// const { width: SCREEN_WIDTH } = Dimensions.get('window');
// // const GREEN      = '#4CAF50';
// // const GREEN_DARK = '#388E3C';
// const GREEN      = '#000000';
// const GREEN_DARK = '#000000';
// const WHITE      = '#FFFFFF';

// const WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
// const monIndex = (jsDay) => (jsDay === 0 ? 6 : jsDay - 1);

// const buildMonthGrid = (year, month) => {
//   const firstDay      = new Date(year, month, 1).getDay();
//   const daysInMonth   = new Date(year, month + 1, 0).getDate();
//   const prevMonthDays = new Date(year, month, 0).getDate();
//   const leadingBlanks = monIndex(firstDay);
//   const cells = [];
//   for (let i = leadingBlanks - 1; i >= 0; i--)
//     cells.push({ date: prevMonthDays - i, currentMonth: false, month: month - 1 });
//   for (let d = 1; d <= daysInMonth; d++)
//     cells.push({ date: d, currentMonth: true, month });
//   let nextDay = 1;
//   while (cells.length % 7 !== 0)
//     cells.push({ date: nextDay++, currentMonth: false, month: month + 1 });
//   return cells;
// };

// const buildWeekStrip = (year, month) => {
//   const daysInMonth = new Date(year, month + 1, 0).getDate();
//   return Array.from({ length: daysInMonth }, (_, i) => {
//     const d = new Date(year, month, i + 1);
//     return { id: String(i + 1), day: WEEKDAY_LABELS[monIndex(d.getDay())], date: i + 1 };
//   });
// };

// const MONTH_NAMES   = ['January','February','March','April','May','June','July','August','September','October','November','December'];
// const WEEKDAY_SHORT = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
// const EASE          = Easing.out(Easing.cubic);

// const GreenCalendar = () => {
//   const today = new Date();

//   const [selectedDate, setSelectedDate]     = useState(today.getDate());
//   const [viewMode, setViewMode]             = useState('week');
//   const [displayYear, setDisplayYear]       = useState(today.getFullYear());
//   const [displayMonth, setDisplayMonth]     = useState(today.getMonth());
//   const [pickerVisible, setPickerVisible]   = useState(false);

//   const weekDates = buildWeekStrip(displayYear, displayMonth);
//   const monthGrid = buildMonthGrid(displayYear, displayMonth);
//   const flatListRef = useRef(null);

//   const displayMonthRef = useRef(displayMonth);
//   const displayYearRef  = useRef(displayYear);
//   useEffect(() => { displayMonthRef.current = displayMonth; }, [displayMonth]);
//   useEffect(() => { displayYearRef.current  = displayYear;  }, [displayYear]);

//   // ── Expand / collapse ─────────────────────────────────────────────────
//   const weekHeightRef  = useRef(0);
//   const monthHeightRef = useRef(0);
//   const animHeight     = useRef(new Animated.Value(0)).current;
//   const viewModeRef    = useRef('week');
//   const weekOpacity    = useRef(new Animated.Value(1)).current;
//   const monthOpacity   = useRef(new Animated.Value(0)).current;

//   const expandCalendar = () => {
//     const target = monthHeightRef.current;
//     if (!target) return;
//     viewModeRef.current = 'month';
//     setViewMode('month');
//     weekOpacity.setValue(0);
//     monthOpacity.setValue(1);
//     Animated.spring(animHeight, {
//       toValue: target,
//       useNativeDriver: false,
//       bounciness: 3,
//       speed: 16,
//     }).start();
//   };

//   const collapseCalendar = () => {
//     const target = weekHeightRef.current;
//     if (!target) return;
//     viewModeRef.current = 'week';
//     setViewMode('week');
//     weekOpacity.setValue(1);
//     monthOpacity.setValue(0);
//     Animated.spring(animHeight, {
//       toValue: target,
//       useNativeDriver: false,
//       bounciness: 3,
//       speed: 16,
//     }).start();
//   };

//   // ── Drag handle ───────────────────────────────────────────────────────
//   const handlePan = useRef(
//     PanResponder.create({
//       onStartShouldSetPanResponder: () => true,
//       onMoveShouldSetPanResponder: (_, g) =>
//         Math.abs(g.dy) > Math.abs(g.dx) && Math.abs(g.dy) > 5,
//       onPanResponderMove: (_, g) => {
//         const wh = weekHeightRef.current;
//         const mh = monthHeightRef.current;
//         if (!wh || !mh) return;
//         if (viewModeRef.current === 'week') {
//           const next  = Math.min(mh, Math.max(wh, wh + g.dy));
//           const ratio = (next - wh) / (mh - wh);
//           animHeight.setValue(next);
//           monthOpacity.setValue(ratio);
//           weekOpacity.setValue(1 - ratio);
//         } else {
//           const next  = Math.max(wh, Math.min(mh, mh + g.dy));
//           const ratio = (next - wh) / (mh - wh);
//           animHeight.setValue(next);
//           monthOpacity.setValue(ratio);
//           weekOpacity.setValue(1 - ratio);
//         }
//       },
//       onPanResponderRelease: () => {
//         const wh = weekHeightRef.current;
//         const mh = monthHeightRef.current;
//         if (!wh || !mh) return;
//         animHeight.stopAnimation(current => {
//           if (current > (wh + mh) / 2) expandCalendar();
//           else collapseCalendar();
//         });
//       },
//     })
//   ).current;

//   useEffect(() => {
//     if (viewMode === 'week') {
//       const timer = setTimeout(() => {
//         flatListRef.current?.scrollToIndex({
//           index: today.getDate() - 1,
//           animated: true,
//           viewPosition: 0.5,
//         });
//       }, 300);
//       return () => clearTimeout(timer);
//     }
//   }, [viewMode, displayMonth]);

//   const selectedDateObj = new Date(displayYear, displayMonth, selectedDate);
//   const dateLabel = `${WEEKDAY_SHORT[selectedDateObj.getDay()]}, ${MONTH_NAMES[displayMonth].slice(0, 3)} ${selectedDate}`;

//   const toggleView = () => {
//     if (viewModeRef.current === 'week') expandCalendar();
//     else collapseCalendar();
//   };

//   // ── Month swipe with fade ─────────────────────────────────────────────
//   const slideAnim   = useRef(new Animated.Value(0)).current;
//   const gridOpacity = useRef(new Animated.Value(1)).current;
//   const isAnimating = useRef(false);

//   const navigateMonth = (direction) => {
//     if (isAnimating.current) return;
//     isAnimating.current = true;
//     const slideOut = direction === 1 ? -SCREEN_WIDTH * 0.3 : SCREEN_WIDTH * 0.3;
//     Animated.parallel([
//       Animated.timing(slideAnim, { toValue: slideOut, duration: 180, easing: EASE, useNativeDriver: true }),
//       Animated.timing(gridOpacity, { toValue: 0, duration: 150, easing: EASE, useNativeDriver: true }),
//     ]).start(() => {
//       slideAnim.setValue(-slideOut);
//       const m = displayMonthRef.current;
//       const y = displayYearRef.current;
//       if (direction === 1) {
//         const newMonth = m === 11 ? 0   : m + 1;
//         const newYear  = m === 11 ? y+1 : y;
//         setDisplayMonth(newMonth);
//         setDisplayYear(newYear);
//       } else {
//         const newMonth = m === 0 ? 11  : m - 1;
//         const newYear  = m === 0 ? y-1 : y;
//         setDisplayMonth(newMonth);
//         setDisplayYear(newYear);
//       }
//       setSelectedDate(1);
//       Animated.parallel([
//         Animated.timing(slideAnim, { toValue: 0, duration: 220, easing: EASE, useNativeDriver: true }),
//         Animated.timing(gridOpacity, { toValue: 1, duration: 200, easing: EASE, useNativeDriver: true }),
//       ]).start(() => { isAnimating.current = false; });
//     });
//   };

//   const swipePan = useRef(
//     PanResponder.create({
//       onMoveShouldSetPanResponder: (_, g) =>
//         Math.abs(g.dx) > Math.abs(g.dy) && Math.abs(g.dx) > 10,
//       onPanResponderMove: (_, g) => {
//         if (isAnimating.current) return;
//         slideAnim.setValue(g.dx);
//         const fade = Math.max(0, 1 - Math.abs(g.dx) / (SCREEN_WIDTH * 0.5));
//         gridOpacity.setValue(fade);
//       },
//       onPanResponderRelease: (_, g) => {
//         if (isAnimating.current) return;
//         const THRESHOLD = SCREEN_WIDTH * 0.25;
//         if      (g.dx < -THRESHOLD) navigateMonth(1);
//         else if (g.dx >  THRESHOLD) navigateMonth(-1);
//         else {
//           Animated.parallel([
//             Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true, bounciness: 6, speed: 20 }),
//             Animated.timing(gridOpacity, { toValue: 1, duration: 180, easing: EASE, useNativeDriver: true }),
//           ]).start();
//         }
//       },
//       onPanResponderTerminate: () => {
//         Animated.parallel([
//           Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true }),
//           Animated.timing(gridOpacity, { toValue: 1, duration: 150, useNativeDriver: true }),
//         ]).start(() => { isAnimating.current = false; });
//       },
//     })
//   ).current;

//   // ── Picker select ─────────────────────────────────────────────────────
//   const onPickerSelect = (newYear, newMonth) => {
//     setDisplayYear(newYear);
//     setDisplayMonth(newMonth);
//     setSelectedDate(1);
//   };

//   // ─────────────────────────────────────────────────────────────────────

//   const renderWeekItem = ({ item }) => {
//     const isSelected = selectedDate === item.date;
//     const isToday =
//       item.date === today.getDate() &&
//       displayMonth === today.getMonth() &&
//       displayYear  === today.getFullYear();
//     return (
//       <TouchableOpacity
//         style={styles.weekCell}
//         onPress={() => setSelectedDate(item.date)}
//         activeOpacity={0.75}
//       >
//         <Text style={[styles.weekDayLabel, isSelected && styles.weekDayLabelSelected]}>
//           {item.day}
//         </Text>
//         <View style={[styles.weekDateBubble, isSelected && styles.weekDateBubbleSelected]}>
//           <Text style={[styles.weekDateText, isSelected && styles.weekDateTextSelected]}>
//             {item.date}
//           </Text>
//           {isToday && !isSelected && <View style={styles.dotIndicator} />}
//         </View>
//       </TouchableOpacity>
//     );
//   };

//   const renderMonthGrid = () => (
//     <Animated.View
//       style={[styles.monthGrid, { transform: [{ translateX: slideAnim }], opacity: gridOpacity }]}
//       {...swipePan.panHandlers}
//     >
//       <View style={styles.monthHeaderRow}>
//         {WEEKDAY_LABELS.map(d => (
//           <Text key={d} style={styles.monthHeaderLabel}>{d}</Text>
//         ))}
//       </View>
//       <View style={styles.monthCells}>
//         {monthGrid.map((cell, idx) => {
//           const isSelected = cell.currentMonth && cell.date === selectedDate;
//           const isToday =
//             cell.currentMonth &&
//             cell.date === today.getDate() &&
//             displayMonth === today.getMonth() &&
//             displayYear  === today.getFullYear();
//           return (
//             <TouchableOpacity
//               key={idx}
//               style={styles.monthCell}
//               onPress={() => cell.currentMonth && setSelectedDate(cell.date)}
//               activeOpacity={0.7}
//             >
//               <View style={[styles.monthDateBubble, isSelected && styles.monthDateBubbleSelected]}>
//                 <Text style={[
//                   styles.monthDateText,
//                   !cell.currentMonth && styles.monthDateTextGrey,
//                   isSelected && styles.monthDateTextSelected,
//                 ]}>
//                   {cell.date}
//                 </Text>
//                 {isToday && !isSelected && <View style={styles.monthDotIndicator} />}
//               </View>
//             </TouchableOpacity>
//           );
//         })}
//       </View>
//     </Animated.View>
//   );

//   return (
//     <View style={styles.header}>
//       <StatusBar backgroundColor={GREEN} barStyle="light-content" />

      

//       <View style={styles.topBar}>
//   <TouchableOpacity
//     onPress={() => setPickerVisible(true)}
//     activeOpacity={0.8}
//     style={styles.dateTouch}
//   >
//     <View style={styles.dateTitleRow}>
//       <Text style={styles.dateTitle}>{dateLabel}</Text>
//     </View>
//   </TouchableOpacity>

//   <TouchableOpacity>
//     <Text style={{ color: '#fff', left: 110}}>Today</Text>
//   </TouchableOpacity>
// </View>


//       {/* Hidden measure views */}
//       <View pointerEvents="none" style={styles.measureView}
//         onLayout={e => {
//           const h = e.nativeEvent.layout.height;
//           if (h > 0 && weekHeightRef.current === 0) {
//             weekHeightRef.current = h;
//             animHeight.setValue(h);
//           }
//         }}
//       >
//         <FlatList
//           horizontal data={weekDates} keyExtractor={item => item.id}
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={styles.weekStrip}
//           getItemLayout={(_, index) => ({ length: 56, offset: 56 * index, index })}
//           renderItem={renderWeekItem} scrollEnabled={false}
//         />
//       </View>
//       <View pointerEvents="none" style={styles.measureView}
//         onLayout={e => {
//           const h = e.nativeEvent.layout.height;
//           if (h > 0 && monthHeightRef.current === 0) {
//             monthHeightRef.current = h;
//           }
//         }}
//       >
//         {renderMonthGrid()}
//       </View>

//       {/* Animated clipping container */}
//       <Animated.View style={{ height: animHeight, overflow: 'hidden' }}>

//         <Animated.View
//           style={{ opacity: weekOpacity }}
//           pointerEvents={viewModeRef.current === 'week' ? 'auto' : 'none'}
//         >
//           <FlatList
//             ref={flatListRef}
//             horizontal
//             data={weekDates}
//             keyExtractor={item => item.id}
//             showsHorizontalScrollIndicator={false}
//             contentContainerStyle={styles.weekStrip}
//             getItemLayout={(_, index) => ({ length: 56, offset: 56 * index, index })}
//             renderItem={renderWeekItem}
//           />
//         </Animated.View>

//         <Animated.View
//           style={[StyleSheet.absoluteFill, { opacity: monthOpacity }]}
//           pointerEvents={viewModeRef.current === 'month' ? 'auto' : 'none'}
//         >
//           {renderMonthGrid()}
//         </Animated.View>

//       </Animated.View>

//       {/* Drag handle */}
//       <View style={styles.dragHandleWrapper} {...handlePan.panHandlers}>
//         <View style={styles.dragHandle} />
//       </View>

//       {/* Month/Year picker modal */}
//       <MonthYearPicker
//         visible={pickerVisible}
//         year={displayYear}
//         month={displayMonth}
//         onSelect={onPickerSelect}
//         onClose={() => setPickerVisible(false)}
//       />
//     </View>
//   );
// };

// export default GreenCalendar;

// const styles = StyleSheet.create({
//   header: {
//     backgroundColor: GREEN,
//     paddingTop: Platform.OS === 'android' ? 36 : 52,
//     paddingHorizontal: 16,
//     shadowColor: GREEN_DARK,
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.35,
//     shadowRadius: 10,
//     bottom: 15,
//     overflow: 'visible', // allow modal to escape
//   },
//   topBar: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 18,
//     justifyContent: 'center',
//    // width
//   },
//   dateTitleRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 2,
//     //flex: 1,
//     justifyContent: 'center',
//   },
//   dateTouch: {
//   alignSelf: 'flex-start',
// },

//   dateTitle: {
//     color: WHITE,
//     fontSize: 16,
//     fontWeight: '700',
//     letterSpacing: 0.3,
//     left: 18
//   },
//   toggleBtn: {
//     padding: 4,
//   },
//   weekStrip: {
//     paddingBottom: 25,
//   },
//   weekCell: {
//     width: 48,
//     marginHorizontal: 4,
//     alignItems: 'center',
//   },
//   weekDayLabel: {
//     color: 'rgba(255,255,255,0.75)',
//     fontSize: 12,
//     marginBottom: 6,
//     fontWeight: '500',
//   },
//   weekDayLabelSelected: {
//     color: WHITE,
//     fontWeight: '700',
//   },
//   weekDateBubble: {
//     width: 38,
//     height: 38,
//     borderRadius: 12,
//     backgroundColor: 'rgba(255,255,255,0.18)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   weekDateBubbleSelected: {
//     // backgroundColor: WHITE,
//     backgroundColor: '#4CAF50'
//   },
//   weekDateText: {
//     color: WHITE,
//     fontSize: 16,
//     fontWeight: '700',
//   },
//   weekDateTextSelected: {
//     // color: GREEN,
//     color: '#ffffff'
//   },
//   dotIndicator: {
//     position: 'absolute',
//     bottom: 4,
//     width: 5,
//     height: 5,
//     borderRadius: 3,
//     backgroundColor: WHITE,
//   },
//   monthGrid: {
//     marginBottom: 14,
//   },
//   monthHeaderRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     marginBottom: 8,
//   },
//   monthHeaderLabel: {
//     color: 'rgba(255,255,255,0.8)',
//     fontSize: 12,
//     fontWeight: '600',
//     width: (SCREEN_WIDTH - 32) / 7,
//     textAlign: 'center',
//   },
//   monthCells: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//   },
//   monthCell: {
//     width: (SCREEN_WIDTH - 32) / 7,
//     height: 42,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   monthDateBubble: {
//     width: 34,
//     height: 34,
//     borderRadius: 17,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255,255,255,0.12)',
//   },
//   monthDateBubbleSelected: {
//     // backgroundColor: WHITE,
//     backgroundColor: '#4CAF50'
//   },
//   monthDateText: {
//     color: WHITE,
//     fontSize: 14,
//     fontWeight: '600',
//   },
//   monthDateTextGrey: {
//     color: 'rgba(255,255,255,0.35)',
//   },
//   monthDateTextSelected: {
//     // color: GREEN,
//     color: '#fff',
//     fontWeight: '800',
//   },
//   monthDotIndicator: {
//     position: 'absolute',
//     bottom: 3,
//     width: 4,
//     height: 4,
//     borderRadius: 2,
//     backgroundColor: WHITE,
//   },
//   measureView: {
//     position: 'absolute',
//     opacity: 0,
//     left: 16,
//     right: 16,
//     top: 9999,
//   },
//   dragHandleWrapper: {
//     alignItems: 'center',
//     paddingVertical: 10,
//   },
//   dragHandle: {
//     width: 40,
//     height: 4,
//     borderRadius: 2,
//     backgroundColor: 'rgba(255,255,255,0.7)',
//     bottom: 8,
//   },
// });

















import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  StatusBar,
  Platform,
  PanResponder,
  Animated,
  Easing,
} from 'react-native';

import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MonthYearPicker from './MonthYearPicker';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const GREEN      = '#000000';
const GREEN_DARK = '#000000';
const WHITE      = '#FFFFFF';

const WEEKDAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const monIndex = (jsDay) => (jsDay === 0 ? 6 : jsDay - 1);

const buildMonthGrid = (year, month) => {
  const firstDay      = new Date(year, month, 1).getDay();
  const daysInMonth   = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();
  const leadingBlanks = monIndex(firstDay);
  const cells = [];
  for (let i = leadingBlanks - 1; i >= 0; i--)
    cells.push({ date: prevMonthDays - i, currentMonth: false, month: month - 1 });
  for (let d = 1; d <= daysInMonth; d++)
    cells.push({ date: d, currentMonth: true, month });
  let nextDay = 1;
  while (cells.length % 7 !== 0)
    cells.push({ date: nextDay++, currentMonth: false, month: month + 1 });
  return cells;
};

const buildWeekStrip = (year, month) => {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  return Array.from({ length: daysInMonth }, (_, i) => {
    const d = new Date(year, month, i + 1);
    return { id: String(i + 1), day: WEEKDAY_LABELS[monIndex(d.getDay())], date: i + 1 };
  });
};

const MONTH_NAMES   = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const WEEKDAY_SHORT = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const EASE          = Easing.out(Easing.cubic);

const GreenCalendar = () => {
  const today = new Date();

  const [selectedDate, setSelectedDate]   = useState(today.getDate());
  const [viewMode, setViewMode]           = useState('week');
  const [displayYear, setDisplayYear]     = useState(today.getFullYear());
  const [displayMonth, setDisplayMonth]   = useState(today.getMonth());
  const [pickerVisible, setPickerVisible] = useState(false);

  const weekDates = buildWeekStrip(displayYear, displayMonth);
  const monthGrid = buildMonthGrid(displayYear, displayMonth);
  const flatListRef = useRef(null);

  const displayMonthRef = useRef(displayMonth);
  const displayYearRef  = useRef(displayYear);
  useEffect(() => { displayMonthRef.current = displayMonth; }, [displayMonth]);
  useEffect(() => { displayYearRef.current  = displayYear;  }, [displayYear]);

  // ── Expand / collapse ─────────────────────────────────────────────────
  const weekHeightRef  = useRef(0);
  const monthHeightRef = useRef(0);
  const animHeight     = useRef(new Animated.Value(0)).current;
  const viewModeRef    = useRef('week');
  const weekOpacity    = useRef(new Animated.Value(1)).current;
  const monthOpacity   = useRef(new Animated.Value(0)).current;

  const isCurrentYear = displayYear === today.getFullYear();

  const expandCalendar = () => {
    const target = monthHeightRef.current;
    if (!target) return;
    viewModeRef.current = 'month';
    setViewMode('month');
    weekOpacity.setValue(0);
    monthOpacity.setValue(1);
    Animated.spring(animHeight, {
      toValue: target,
      useNativeDriver: false,
      bounciness: 3,
      speed: 16,
    }).start();
  };

  const collapseCalendar = () => {
    const target = weekHeightRef.current;
    if (!target) return;
    viewModeRef.current = 'week';
    setViewMode('week');
    weekOpacity.setValue(1);
    monthOpacity.setValue(0);
    Animated.spring(animHeight, {
      toValue: target,
      useNativeDriver: false,
      bounciness: 3,
      speed: 16,
    }).start();
  };

  
  const handlePan = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dy) > Math.abs(g.dx) && Math.abs(g.dy) > 5,
      onPanResponderMove: (_, g) => {
        const wh = weekHeightRef.current;
        const mh = monthHeightRef.current;
        if (!wh || !mh) return;
        if (viewModeRef.current === 'week') {
          const next  = Math.min(mh, Math.max(wh, wh + g.dy));
          const ratio = (next - wh) / (mh - wh);
          animHeight.setValue(next);
          monthOpacity.setValue(ratio);
          weekOpacity.setValue(1 - ratio);
        } else {
          const next  = Math.max(wh, Math.min(mh, mh + g.dy));
          const ratio = (next - wh) / (mh - wh);
          animHeight.setValue(next);
          monthOpacity.setValue(ratio);
          weekOpacity.setValue(1 - ratio);
        }
      },
      onPanResponderRelease: () => {
        const wh = weekHeightRef.current;
        const mh = monthHeightRef.current;
        if (!wh || !mh) return;
        animHeight.stopAnimation(current => {
          if (current > (wh + mh) / 2) expandCalendar();
          else collapseCalendar();
        });
      },
    })
  ).current;

  // Auto-scroll week strip to today when month matches
  useEffect(() => {
    if (
      viewMode === 'week' &&
      displayMonth === today.getMonth() &&
      displayYear === today.getFullYear()
    ) {
      const timer = setTimeout(() => {
        flatListRef.current?.scrollToIndex({
          index: today.getDate() - 1,
          animated: true,
          viewPosition: 0.5,
        });
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [viewMode, displayMonth, displayYear]);

  const selectedDateObj = new Date(displayYear, displayMonth, selectedDate);
  const dateLabel = `${WEEKDAY_SHORT[selectedDateObj.getDay()]}, ${MONTH_NAMES[displayMonth].slice(0, 3)} ${selectedDate}`;

  const toggleView = () => {
    if (viewModeRef.current === 'week') expandCalendar();
    else collapseCalendar();
  };

  // ── TODAY button handler ──────────────────────────────────────────────
  const goToToday = () => {
    const todayDate  = today.getDate();
    const todayMonth = today.getMonth();
    const todayYear  = today.getFullYear();

    setDisplayYear(todayYear);
    setDisplayMonth(todayMonth);
    setSelectedDate(todayDate);

    // Scroll week strip to today after state settles
    setTimeout(() => {
      flatListRef.current?.scrollToIndex({
        index: todayDate - 1,
        animated: true,
        viewPosition: 0.5,
      });
    }, 150);
  };

  // ── Month swipe with fade ─────────────────────────────────────────────
  const slideAnim   = useRef(new Animated.Value(0)).current;
  const gridOpacity = useRef(new Animated.Value(1)).current;
  const isAnimating = useRef(false);

  const navigateMonth = (direction) => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    const slideOut = direction === 1 ? -SCREEN_WIDTH * 0.3 : SCREEN_WIDTH * 0.3;
    Animated.parallel([
      Animated.timing(slideAnim, { toValue: slideOut, duration: 180, easing: EASE, useNativeDriver: true }),
      Animated.timing(gridOpacity, { toValue: 0, duration: 150, easing: EASE, useNativeDriver: true }),
    ]).start(() => {
      slideAnim.setValue(-slideOut);
      const m = displayMonthRef.current;
      const y = displayYearRef.current;
      if (direction === 1) {
        const newMonth = m === 11 ? 0   : m + 1;
        const newYear  = m === 11 ? y+1 : y;
        setDisplayMonth(newMonth);
        setDisplayYear(newYear);
      } else {
        const newMonth = m === 0 ? 11  : m - 1;
        const newYear  = m === 0 ? y-1 : y;
        setDisplayMonth(newMonth);
        setDisplayYear(newYear);
      }
      setSelectedDate(1);
      Animated.parallel([
        Animated.timing(slideAnim, { toValue: 0, duration: 220, easing: EASE, useNativeDriver: true }),
        Animated.timing(gridOpacity, { toValue: 1, duration: 200, easing: EASE, useNativeDriver: true }),
      ]).start(() => { isAnimating.current = false; });
    });
  };

  const swipePan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dx) > Math.abs(g.dy) && Math.abs(g.dx) > 10,
      onPanResponderMove: (_, g) => {
        if (isAnimating.current) return;
        slideAnim.setValue(g.dx);
        const fade = Math.max(0, 1 - Math.abs(g.dx) / (SCREEN_WIDTH * 0.5));
        gridOpacity.setValue(fade);
      },
      onPanResponderRelease: (_, g) => {
        if (isAnimating.current) return;
        const THRESHOLD = SCREEN_WIDTH * 0.25;
        if      (g.dx < -THRESHOLD) navigateMonth(1);
        else if (g.dx >  THRESHOLD) navigateMonth(-1);
        else {
          Animated.parallel([
            Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true, bounciness: 6, speed: 20 }),
            Animated.timing(gridOpacity, { toValue: 1, duration: 180, easing: EASE, useNativeDriver: true }),
          ]).start();
        }
      },
      onPanResponderTerminate: () => {
        Animated.parallel([
          Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true }),
          Animated.timing(gridOpacity, { toValue: 1, duration: 150, useNativeDriver: true }),
        ]).start(() => { isAnimating.current = false; });
      },
    })
  ).current;

  // ── Picker select ─────────────────────────────────────────────────────
  const onPickerSelect = (newYear, newMonth) => {
    setDisplayYear(newYear);
    setDisplayMonth(newMonth);
    setSelectedDate(1);
  };

  // ─────────────────────────────────────────────────────────────────────

  const renderWeekItem = ({ item }) => {
    const isSelected = selectedDate === item.date;
    const isToday =
      item.date === today.getDate() &&
      displayMonth === today.getMonth() &&
      displayYear  === today.getFullYear();
    return (
      <TouchableOpacity
        style={styles.weekCell}
        onPress={() => setSelectedDate(item.date)}
        activeOpacity={0.75}
      >
        <Text style={[styles.weekDayLabel, isSelected && styles.weekDayLabelSelected]}>
          {item.day}
        </Text>
        <View style={[styles.weekDateBubble, isSelected && styles.weekDateBubbleSelected]}>
          <Text style={[styles.weekDateText, isSelected && styles.weekDateTextSelected]}>
            {item.date}
          </Text>
          {isToday && !isSelected && <View style={styles.dotIndicator} />}
        </View>
      </TouchableOpacity>
    );
  };

  const renderMonthGrid = () => (
    <Animated.View
      style={[styles.monthGrid, { transform: [{ translateX: slideAnim }], opacity: gridOpacity }]}
      {...swipePan.panHandlers}
    >
      <View style={styles.monthHeaderRow}>
        {WEEKDAY_LABELS.map(d => (
          <Text key={d} style={styles.monthHeaderLabel}>{d}</Text>
        ))}
      </View>
      <View style={styles.monthCells}>
        {monthGrid.map((cell, idx) => {
          const isSelected = cell.currentMonth && cell.date === selectedDate;
          const isToday =
            cell.currentMonth &&
            cell.date === today.getDate() &&
            displayMonth === today.getMonth() &&
            displayYear  === today.getFullYear();
          return (
            <TouchableOpacity
              key={idx}
              style={styles.monthCell}
              onPress={() => cell.currentMonth && setSelectedDate(cell.date)}
              activeOpacity={0.7}
            >
              <View style={[styles.monthDateBubble, isSelected && styles.monthDateBubbleSelected]}>
                <Text style={[
                  styles.monthDateText,
                  !cell.currentMonth && styles.monthDateTextGrey,
                  isSelected && styles.monthDateTextSelected,
                ]}>
                  {cell.date}
                </Text>
                {isToday && !isSelected && <View style={styles.monthDotIndicator} />}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </Animated.View>
  );

  return (
    <View style={styles.header}>
      <StatusBar backgroundColor={GREEN} barStyle="light-content" />

      <View style={styles.topBar}>
        {/* Date label — opens picker */}
        <TouchableOpacity
          onPress={() => setPickerVisible(true)}
          activeOpacity={0.8}
          style={styles.dateTouch}
        >
        
            <Text style={styles.dateTitle}>{dateLabel}</Text>
         
        </TouchableOpacity>

        {!isCurrentYear &&  (
         
            <Text style={{color:'#fff', right: 82,fontSize: 16,fontWeight: '700',}}>{displayYear} </Text>
          
  
)}

        {/* Today button — resets to today */}
        <TouchableOpacity onPress={goToToday} style={styles.todayBtn} activeOpacity={0.7}>
          <Text style={styles.todayText}>Today</Text>
        </TouchableOpacity>
      </View>

      {/* Hidden measure views */}
      <View pointerEvents="none" style={styles.measureView}
        onLayout={e => {
          const h = e.nativeEvent.layout.height;
          if (h > 0 && weekHeightRef.current === 0) {
            weekHeightRef.current = h;
            animHeight.setValue(h);
          }
        }}
      >
        <FlatList
          horizontal data={weekDates} keyExtractor={item => item.id}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.weekStrip}
          getItemLayout={(_, index) => ({ length: 56, offset: 56 * index, index })}
          renderItem={renderWeekItem} scrollEnabled={false}
        />
      </View>
      <View pointerEvents="none" style={styles.measureView}
        onLayout={e => {
          const h = e.nativeEvent.layout.height;
          if (h > 0 && monthHeightRef.current === 0) {
            monthHeightRef.current = h;
          }
        }}
      >
        {renderMonthGrid()}
      </View>

      {/* Animated clipping container */}
      <Animated.View style={{ height: animHeight, overflow: 'hidden' }}>

        <Animated.View
          style={{ opacity: weekOpacity }}
          pointerEvents={viewModeRef.current === 'week' ? 'auto' : 'none'}
        >
          <FlatList
            ref={flatListRef}
            horizontal
            data={weekDates}
            keyExtractor={item => item.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.weekStrip}
            getItemLayout={(_, index) => ({ length: 56, offset: 56 * index, index })}
            renderItem={renderWeekItem}
          />
        </Animated.View>

        <Animated.View
          style={[StyleSheet.absoluteFill, { opacity: monthOpacity }]}
          pointerEvents={viewModeRef.current === 'month' ? 'auto' : 'none'}
        >
          {renderMonthGrid()}
        </Animated.View>

      </Animated.View>

      {/* Drag handle */}
      <View style={styles.dragHandleWrapper} {...handlePan.panHandlers}>
        <View style={styles.dragHandle} />
      </View>

      {/* Month/Year picker modal — passes live displayYear/displayMonth so it reflects today after reset */}
      <MonthYearPicker
        visible={pickerVisible}
        year={displayYear}
        month={displayMonth}
        onSelect={onPickerSelect}
        onClose={() => setPickerVisible(false)}
      />
    </View>
  );
};

export default GreenCalendar;

const styles = StyleSheet.create({
  header: {
    backgroundColor: GREEN,
    paddingTop: Platform.OS === 'android' ? 36 : 52,
    paddingHorizontal: 16,
    shadowColor: GREEN_DARK,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    bottom: 15,
    overflow: 'visible',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    justifyContent: 'space-between', // date left, today right
  },
  dateTouch: {
  //  flex: 1,
  },
  // dateTitleRow: {
  //   flexDirection: 'row',
  //   alignItems: 'center',
  //   //width: 30
  // },
  dateTitle: {
    color: WHITE,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  todayBtn: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.5)',
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  todayText: {
    color: WHITE,
    fontSize: 13,
    fontWeight: '600',
  },
  weekStrip: {
    paddingBottom: 25,
  },
  weekCell: {
    width: 48,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  weekDayLabel: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 12,
    marginBottom: 6,
    fontWeight: '500',
  },
  weekDayLabelSelected: {
    color: WHITE,
    fontWeight: '700',
  },
  weekDateBubble: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.18)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  weekDateBubbleSelected: {
    backgroundColor: '#4CAF50',
  },
  weekDateText: {
    color: WHITE,
    fontSize: 16,
    fontWeight: '700',
  },
  weekDateTextSelected: {
    color: '#ffffff',
  },
  dotIndicator: {
    position: 'absolute',
    bottom: 4,
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: WHITE,
  },
  monthGrid: {
    marginBottom: 14,
  },
  monthHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  monthHeaderLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    fontWeight: '600',
    width: (SCREEN_WIDTH - 32) / 7,
    textAlign: 'center',
  },
  monthCells: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  monthCell: {
    width: (SCREEN_WIDTH - 32) / 7,
    height: 42,
    justifyContent: 'center',
    alignItems: 'center',
  },
  monthDateBubble: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  monthDateBubbleSelected: {
    backgroundColor: '#4CAF50',
  },
  monthDateText: {
    color: WHITE,
    fontSize: 14,
    fontWeight: '600',
  },
  monthDateTextGrey: {
    color: 'rgba(255,255,255,0.35)',
  },
  monthDateTextSelected: {
    color: '#fff',
    fontWeight: '800',
  },
  monthDotIndicator: {
    position: 'absolute',
    bottom: 3,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: WHITE,
  },
  measureView: {
    position: 'absolute',
    opacity: 0,
    left: 16,
    right: 16,
    top: 9999,
  },
  dragHandleWrapper: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  dragHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.7)',
    bottom: 8,
  },
});