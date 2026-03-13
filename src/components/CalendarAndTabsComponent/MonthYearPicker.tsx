// import React, { useRef, useState } from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   Dimensions,
//   Modal,
//   PanResponder,
//   Animated,
//   Easing,
// } from 'react-native';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

// const { width: SCREEN_WIDTH } = Dimensions.get('window');
// const EASE = Easing.out(Easing.cubic);

// const MONTH_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sept','Oct','Nov','Dec'];

// // Build 12-year grid starting from a base year rounded to nearest 12-block
// const getYearBlock = (year) => {
//   const base = Math.floor(year / 12) * 12;
//   return Array.from({ length: 12 }, (_, i) => base + i);
// };

// const MonthYearPicker = ({ visible, year, month, onSelect, onClose }) => {
//   const [pickerMode, setPickerMode] = useState('month'); // 'month' | 'year'
//   const [shownYear, setShownYear]   = useState(year);
//   const [yearBlock, setYearBlock]   = useState(getYearBlock(year));

//   // Slide animation for swipe transitions
//   const slideAnim   = useRef(new Animated.Value(0)).current;
//   const gridOpacity = useRef(new Animated.Value(1)).current;
//   const isAnim      = useRef(false);

//   const slide = (direction, onMid) => {
//     if (isAnim.current) return;
//     isAnim.current = true;
//     const out = direction === 1 ? -SCREEN_WIDTH * 0.6 : SCREEN_WIDTH * 0.6;
//     Animated.parallel([
//       Animated.timing(slideAnim, { toValue: out, duration: 160, easing: EASE, useNativeDriver: true }),
//       Animated.timing(gridOpacity, { toValue: 0, duration: 130, easing: EASE, useNativeDriver: true }),
//     ]).start(() => {
//       slideAnim.setValue(-out);
//       onMid();
//       Animated.parallel([
//         Animated.timing(slideAnim, { toValue: 0, duration: 200, easing: EASE, useNativeDriver: true }),
//         Animated.timing(gridOpacity, { toValue: 1, duration: 180, easing: EASE, useNativeDriver: true }),
//       ]).start(() => { isAnim.current = false; });
//     });
//   };

//   const prevMonth = () => slide(-1, () => setShownYear(y => y - 1));
//   const nextMonth = () => slide(1,  () => setShownYear(y => y + 1));
//   const prevYear  = () => slide(-1, () => setYearBlock(getYearBlock(yearBlock[0] - 12)));
//   const nextYear  = () => slide(1,  () => setYearBlock(getYearBlock(yearBlock[0] + 12)));

//   // Swipe pan for both modes
//   const swipePan = useRef(
//     PanResponder.create({
//       onMoveShouldSetPanResponder: (_, g) =>
//         Math.abs(g.dx) > Math.abs(g.dy) && Math.abs(g.dx) > 10,
//       onPanResponderMove: (_, g) => {
//         if (isAnim.current) return;
//         slideAnim.setValue(g.dx * 0.4);
//         gridOpacity.setValue(Math.max(0.3, 1 - Math.abs(g.dx) / (SCREEN_WIDTH * 0.8)));
//       },
//       onPanResponderRelease: (_, g) => {
//         if (isAnim.current) return;
//         const THRESH = SCREEN_WIDTH * 0.2;
//         if (g.dx < -THRESH) {
//           pickerMode === 'month' ? nextMonth() : nextYear();
//         } else if (g.dx > THRESH) {
//           pickerMode === 'month' ? prevMonth() : prevYear();
//         } else {
//           Animated.parallel([
//             Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true, bounciness: 5 }),
//             Animated.timing(gridOpacity, { toValue: 1, duration: 150, useNativeDriver: true }),
//           ]).start();
//         }
//       },
//     })
//   ).current;

//   const handleMonthSelect = (m) => {
//     onSelect(shownYear, m);
//     onClose();
//   };

//   const handleYearSelect = (y) => {
//     setShownYear(y);
//     setPickerMode('month');
//   };

//   const toggleMode = () => {
//     setPickerMode(m => m === 'month' ? 'year' : 'month');
//     if (pickerMode === 'year') {
//       setYearBlock(getYearBlock(shownYear));
//     }
//   };

//   const yearLabel = pickerMode === 'month'
//     ? `${shownYear}`
//     : `${yearBlock[0]} - ${yearBlock[11]}`;

//   return (
//     <Modal
//       visible={visible}
//       transparent
//       animationType="fade"
//       onRequestClose={onClose}
//     >
//       <TouchableOpacity style={s.backdrop} activeOpacity={1} onPress={onClose} />

//       <View style={s.sheet}>
//         {/* Header row */}
//         <View style={s.header}>
//           <TouchableOpacity onPress={pickerMode === 'month' ? prevMonth : prevYear} style={s.arrow}>
//             <MaterialIcons name="chevron-left" size={24} color="#fff" />
//           </TouchableOpacity>

//           <TouchableOpacity style={s.yearBtn} onPress={toggleMode}>
//             <Text style={s.yearText}>{yearLabel}</Text>
//             <MaterialIcons
//               name={pickerMode === 'month' ? 'arrow-drop-down' : 'arrow-drop-up'}
//               size={20}
//               color="#fff"
//             />
//           </TouchableOpacity>

//           <TouchableOpacity onPress={pickerMode === 'month' ? nextMonth : nextYear} style={s.arrow}>
//             <MaterialIcons name="chevron-right" size={24} color="#fff" />
//           </TouchableOpacity>
//         </View>

//         {/* Grid */}
//         <Animated.View
//           style={[s.grid, { transform: [{ translateX: slideAnim }], opacity: gridOpacity }]}
//           {...swipePan.panHandlers}
//         >
//           {pickerMode === 'month'
//             ? MONTH_SHORT.map((m, idx) => {
//                 const isSelected = idx === month && shownYear === year;
//                 return (
//                   <TouchableOpacity
//                     key={m}
//                     style={[s.bubble, isSelected && s.bubbleSelected]}
//                     onPress={() => handleMonthSelect(idx)}
//                     activeOpacity={0.75}
//                   >
//                     <Text style={[s.bubbleText, isSelected && s.bubbleTextSelected]}>{m}</Text>
//                   </TouchableOpacity>
//                 );
//               })
//             : yearBlock.map((y) => {
//                 const isSelected = y === year;
//                 return (
//                   <TouchableOpacity
//                     key={y}
//                     style={[s.bubble, isSelected && s.bubbleSelected]}
//                     onPress={() => handleYearSelect(y)}
//                     activeOpacity={0.75}
//                   >
//                     <Text style={[s.bubbleText, isSelected && s.bubbleTextSelected]}>{y}</Text>
//                   </TouchableOpacity>
//                 );
//               })
//           }
//         </Animated.View>
//       </View>
//     </Modal>
//   );
// };

// export default MonthYearPicker;

// const s = StyleSheet.create({
//   backdrop: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.45)',
//   },
//   sheet: {
//     position: 'absolute',
//     bottom: 0,
//     left: 0,
//     right: 0,
//     backgroundColor: '#2a2a2a',
//     borderTopLeftRadius: 24,
//     borderTopRightRadius: 24,
//     paddingTop: 12,
    
//     paddingHorizontal: 16,
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 10,
//     paddingHorizontal: 4,
//   },
//   arrow: {
//     padding: 8,
//   },
//   yearBtn: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 4,
//   },
//   yearText: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: '700',
//     letterSpacing: 0.3,
//   },
//   grid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     rowGap: 14,
//     top:12
//   },
//   bubble: {
//     width: (SCREEN_WIDTH - 32 - 3 * 12) / 4,
//     aspectRatio: 1,
//     borderRadius: 999,
//     borderWidth: 1.5,
//     borderColor: 'rgba(255,255,255,0.25)',
//     backgroundColor: 'rgba(255,255,255,0.06)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   bubbleSelected: {
//     backgroundColor: '#4CAF50',
//     borderColor: '#4CAF50',
//   },
//   bubbleText: {
//     color: '#fff',
//     fontSize: 14,
//     fontWeight: '600',
//     bottom: 14
    
//   },
//   bubbleTextSelected: {
//     fontWeight: '800',
//   },
// });















import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Modal,
  PanResponder,
  Animated,
  Easing,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const EASE = Easing.out(Easing.cubic);

const MONTH_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sept','Oct','Nov','Dec'];

const getYearBlock = (year) => {
  const base = Math.floor(year / 12) * 12;
  return Array.from({ length: 12 }, (_, i) => base + i);
};

const MonthYearPicker = ({ visible, year, month, onSelect, onClose }) => {
  const [pickerMode, setPickerMode] = useState('month');
  const [shownYear, setShownYear]   = useState(year);
  const [yearBlock, setYearBlock]   = useState(getYearBlock(year));

  // ── FRESH REFS — always current values, readable inside PanResponder ──
  const pickerModeRef = useRef(pickerMode);
  const yearBlockRef  = useRef(yearBlock);
  useEffect(() => { pickerModeRef.current = pickerMode; }, [pickerMode]);
  useEffect(() => { yearBlockRef.current  = yearBlock;  }, [yearBlock]);

  // Sync internal state when modal opens with new year/month from outside
  useEffect(() => {
    if (visible) {
      setShownYear(year);
      setYearBlock(getYearBlock(year));
      setPickerMode('month');
    }
  }, [visible]);

  // ── Slide animation ───────────────────────────────────────────────────
  const slideAnim   = useRef(new Animated.Value(0)).current;
  const gridOpacity = useRef(new Animated.Value(1)).current;
  const isAnim      = useRef(false);

  const slide = (direction, onMid) => {
    if (isAnim.current) return;
    isAnim.current = true;
    const out = direction === 1 ? -SCREEN_WIDTH * 0.6 : SCREEN_WIDTH * 0.6;
    Animated.parallel([
      Animated.timing(slideAnim, { toValue: out, duration: 160, easing: EASE, useNativeDriver: true }),
      Animated.timing(gridOpacity, { toValue: 0, duration: 130, easing: EASE, useNativeDriver: true }),
    ]).start(() => {
      slideAnim.setValue(-out);
      onMid();
      Animated.parallel([
        Animated.timing(slideAnim, { toValue: 0, duration: 200, easing: EASE, useNativeDriver: true }),
        Animated.timing(gridOpacity, { toValue: 1, duration: 180, easing: EASE, useNativeDriver: true }),
      ]).start(() => { isAnim.current = false; });
    });
  };

  const prevMonth = () => slide(-1, () => setShownYear(y => y - 1));
  const nextMonth = () => slide(1,  () => setShownYear(y => y + 1));
  const prevYear  = () => slide(-1, () => {
    const newBlock = getYearBlock(yearBlockRef.current[0] - 12);
    setYearBlock(newBlock);
  });
  const nextYear  = () => slide(1, () => {
    const newBlock = getYearBlock(yearBlockRef.current[0] + 12);
    setYearBlock(newBlock);
  });

  // ── Swipe pan — reads pickerModeRef so it's NEVER stale ──────────────
  const swipePan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) =>
        Math.abs(g.dx) > Math.abs(g.dy) && Math.abs(g.dx) > 10,
      onPanResponderMove: (_, g) => {
        if (isAnim.current) return;
        slideAnim.setValue(g.dx * 0.4);
        gridOpacity.setValue(Math.max(0.3, 1 - Math.abs(g.dx) / (SCREEN_WIDTH * 0.8)));
      },
      onPanResponderRelease: (_, g) => {
        if (isAnim.current) return;
        const THRESH = SCREEN_WIDTH * 0.2;
        const mode = pickerModeRef.current; // ← always fresh, no stale closure
        if (g.dx < -THRESH) {
          mode === 'month' ? nextMonth() : nextYear();
        } else if (g.dx > THRESH) {
          mode === 'month' ? prevMonth() : prevYear();
        } else {
          Animated.parallel([
            Animated.spring(slideAnim, { toValue: 0, useNativeDriver: true, bounciness: 5 }),
            Animated.timing(gridOpacity, { toValue: 1, duration: 150, useNativeDriver: true }),
          ]).start();
        }
      },
    })
  ).current;

  const handleMonthSelect = (m) => {
    onSelect(shownYear, m);
    onClose();
  };

  const handleYearSelect = (y) => {
    setShownYear(y);
    setPickerMode('month');
  };

  const toggleMode = () => {
    if (pickerMode === 'month') {
      setPickerMode('year');
    } else {
      setYearBlock(getYearBlock(shownYear));
      setPickerMode('month');
    }
  };

  const yearLabel = pickerMode === 'month'
    ? `${shownYear}`
    : `${yearBlock[0]} - ${yearBlock[11]}`;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity style={s.backdrop} activeOpacity={1} onPress={onClose} />

      <View style={s.sheet}>
        {/* Header row */}
        <View style={s.header}>
          <TouchableOpacity onPress={pickerMode === 'month' ? prevMonth : prevYear} style={s.arrow}>
            <MaterialIcons name="chevron-left" size={24} color="#fff" />
          </TouchableOpacity>

          <TouchableOpacity style={s.yearBtn} onPress={toggleMode}>
            <Text style={s.yearText}>{yearLabel}</Text>
            <MaterialIcons
              name={pickerMode === 'month' ? 'arrow-drop-down' : 'arrow-drop-up'}
              size={20}
              color="#fff"
            />
          </TouchableOpacity>

          <TouchableOpacity onPress={pickerMode === 'month' ? nextMonth : nextYear} style={s.arrow}>
            <MaterialIcons name="chevron-right" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Grid */}
        <Animated.View
          style={[s.grid, { transform: [{ translateX: slideAnim }], opacity: gridOpacity }]}
          {...swipePan.panHandlers}
        >
          {pickerMode === 'month'
            ? MONTH_SHORT.map((m, idx) => {
                const isSelected = idx === month && shownYear === year;
                return (
                  <TouchableOpacity
                    key={m}
                    style={[s.bubble, isSelected && s.bubbleSelected]}
                    onPress={() => handleMonthSelect(idx)}
                    activeOpacity={0.75}
                  >
                    <Text style={[s.bubbleText, isSelected && s.bubbleTextSelected]}>{m}</Text>
                  </TouchableOpacity>
                );
              })
            : yearBlock.map((y) => {
                const isSelected = y === year;
                return (
                  <TouchableOpacity
                    key={y}
                    style={[s.bubble, isSelected && s.bubbleSelected]}
                    onPress={() => handleYearSelect(y)}
                    activeOpacity={0.75}
                  >
                    <Text style={[s.bubbleText, isSelected && s.bubbleTextSelected]}>{y}</Text>
                  </TouchableOpacity>
                );
              })
          }
        </Animated.View>
      </View>
    </Modal>
  );
};

export default MonthYearPicker;

const s = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#2a2a2a',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 12,
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingHorizontal: 4,
  },
  arrow: {
    padding: 8,
  },
  yearBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  yearText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
    top: 12,
  },
  bubble: {
    width: (SCREEN_WIDTH - 32 - 3 * 12) / 4,
    aspectRatio: 1,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.25)',
    backgroundColor: 'rgba(255,255,255,0.06)',
    justifyContent: 'center',
    alignItems: 'center',
    rowGap:5
  },
  bubbleSelected: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  bubbleText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    bottom: 14,
  },
  bubbleTextSelected: {
    fontWeight: '800',
  },
});