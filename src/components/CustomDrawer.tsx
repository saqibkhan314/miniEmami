// import React, { useEffect, useRef } from "react";
// import {
//   View, Text, Modal, TouchableOpacity, TouchableWithoutFeedback,
//   StyleSheet, Animated, Dimensions, StatusBar, Platform,
// } from "react-native";
// import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

// const DRAWER_WIDTH = Dimensions.get("window").width * 0.78;

// export const CustomDrawer = ({ visible, onClose, user, onMenuPress }) => {
//   const slideAnim = useRef(new Animated.Value(DRAWER_WIDTH)).current;

//   useEffect(() => {
//     Animated.spring(slideAnim, {
//       toValue: visible ? 0 : DRAWER_WIDTH,
//       useNativeDriver: true,
//       tension: 60,
//       friction: 12,
//     }).start();
//   }, [visible]);

//   return (
//     <Modal visible={visible} transparent animationType="none" statusBarTranslucent onRequestClose={onClose}>

//       <TouchableWithoutFeedback onPress={onClose}>
//         <View style={styles.backdrop} />
//       </TouchableWithoutFeedback>

//       <Animated.View style={[styles.drawer, { transform: [{ translateX: slideAnim }] }]}>

        
//         <View style={styles.header}>
//           <View style={styles.logoRow}>
//             <View style={styles.logoCircle}>
//               <MaterialCommunityIcons name="fire" size={22} color="#f97316" />
//             </View>
//             <Text style={styles.logoText}>
//               <Text style={{ color: "#f97316", fontStyle: "italic" }}>ε</Text>mami
//               <Text style={{ color: "#f97316" }}>*</Text>
//             </Text>
//           </View>

//           <View style={styles.userCard}>
//             <Text style={styles.userName}>{user?.name ?? "Saumen Biswas"}</Text>
//             <Text style={styles.userInfo}>Email: {user?.email ?? "gauravaheer@crmlanding.in"}</Text>
//             <Text style={styles.userInfo}>Phone: {user?.phone ?? "9836640095"}</Text>
//             <Text style={styles.userInfo}>Emp Code: {user?.empCode ?? "EALSR10544"}</Text>
//           </View>
//         </View>

//         {/* 3 MENU BUTTONS */}
//         <View style={styles.menuList}>
          
//             <TouchableOpacity
           
//               style={styles.menuItem}
//               activeOpacity={0.7}
            
//             >
//               <View style={styles.iconBox}>
//                 <MaterialCommunityIcons name='plus-box-outline' size={22} color="#1a3c8f" />
//               </View>
//               <Text style={styles.menuLabel}>Add Product</Text>
//             </TouchableOpacity>
//             <TouchableOpacity
//               style={styles.menuItem}
//               activeOpacity={0.7}
           
//             >
//               <View style={styles.iconBox}>
//                 <MaterialCommunityIcons name='map-marker-outline' size={22} color="#1a3c8f" />
//               </View>
//               <Text style={styles.menuLabel}>Visits</Text>
//             </TouchableOpacity>
//             <TouchableOpacity
           
//               style={styles.menuItem}
//               activeOpacity={0.7}
            
//             >
//               <View style={styles.iconBox}>
//                 <MaterialCommunityIcons name='calendar-today' size={22} color="#1a3c8f" />
//               </View>
//               <Text style={styles.menuLabel}>Beat Day</Text>
//             </TouchableOpacity>
          
//         </View>

//         <View style={styles.footer}>
//           <TouchableOpacity style={styles.footerRow} activeOpacity={0.7}>
//             <MaterialCommunityIcons name="logout" size={20} color="#e53935" style={{ marginRight: 12 }} />
//             <Text style={{ fontSize: 15, fontWeight: "600", color: "#e53935" }}>Logout</Text>
//           </TouchableOpacity>
//           <View style={styles.pill} />
//         </View>

//       </Animated.View>
//     </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   backdrop: {
//     ...StyleSheet.absoluteFillObject,
//     backgroundColor: "rgba(0,0,0,0.45)",
//   },
//   drawer: {
//     position: "absolute",
//     right: 0, top: 0, bottom: 0,
//     width: DRAWER_WIDTH,
//     backgroundColor: "#fff",
//     elevation: 20,
//     shadowColor: "#000",
//     shadowOffset: { width: -3, height: 0 },
//     shadowOpacity: 0.2,
//     shadowRadius: 10,
//   },
//   header: {
//     backgroundColor: "#1a3c8f",
//     paddingTop: Platform.OS === "android" ? (StatusBar.currentHeight || 24) + 10 : 54,
//     paddingBottom: 20,
//     paddingHorizontal: 18,
//     borderBottomLeftRadius: 30
//   },
//   logoRow: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
//   logoCircle: {
//     width: 36, height: 36, borderRadius: 18,
//     backgroundColor: "#fff", alignItems: "center", justifyContent: "center", marginRight: 8,
//   },
//   logoText: { color: "#fff", fontSize: 22, fontWeight: "700" },
//   userCard: { backgroundColor: "rgba(255,255,255,0.15)", borderRadius: 10, padding: 14 },
//   userName: { color: "#fff", fontSize: 16, fontWeight: "700", marginBottom: 6 },
//   userInfo: { color: "rgba(255,255,255,0.85)", fontSize: 12.5, lineHeight: 19 },
//   menuList: { flex: 1, paddingHorizontal: 14, paddingTop: 14 },
//   menuItem: {
//     flexDirection: "row", alignItems: "center",
//     backgroundColor: "#fff", borderRadius: 12,
//     borderWidth: 1, borderColor: "#e8edf8",
//     paddingVertical: 15, paddingHorizontal: 12,
//     marginVertical: 5, elevation: 2,
//     shadowColor: "#000", shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.06, shadowRadius: 3,
//   },
//   iconBox: {
//     width: 38, height: 38, borderRadius: 8,
//     backgroundColor: "#eef1fb",
//     alignItems: "center", justifyContent: "center", marginRight: 14,
//   },
//   menuLabel: { fontSize: 15, fontWeight: "600", color: "#1a1a2e" },
//   footer: { paddingHorizontal: 18, paddingBottom: 14, borderTopWidth: 1, borderTopColor: "#eee" },
//   footerRow: { flexDirection: "row", alignItems: "center", paddingVertical: 14 },
//   pill: { width: 40, height: 4, borderRadius: 2, backgroundColor: "#ddd", alignSelf: "center", marginTop: 6 },
// });







import { useNavigation } from "@react-navigation/native";
import {
  View, Text, Modal, TouchableOpacity, TouchableWithoutFeedback,
  StyleSheet, Dimensions, StatusBar, Platform,
} from "react-native";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

const DRAWER_WIDTH = Dimensions.get("window").width * 0.78;

export const CustomDrawer = ({ visible, onClose }) => {
  const navigation = useNavigation();
  return (
    <Modal visible={visible} transparent animationType="none" statusBarTranslucent onRequestClose={onClose}>

      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.backdrop} />
      </TouchableWithoutFeedback>

      <View style={styles.drawer}>

        
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <View style={styles.logoCircle}>
              <MaterialCommunityIcons name="fire" size={22} color="#f97316" />
            </View>
            <Text style={styles.logoText}>
              <Text style={{ color: "#ffffff" }}>Emami</Text>
              {/* <Text style={{ color: "#f97316" }}>*</Text> */}
            </Text>
          </View>

          <View style={styles.userCard}>
            <Text style={styles.userName}>Saumen Biswas</Text>
            <Text style={styles.userInfo}>Email: gauravaheer@crmlanding.in</Text>
            <Text style={styles.userInfo}>Phone: 9836640095</Text>
            <Text style={styles.userInfo}>Emp Code: EALSR10544</Text>
          </View>
        </View>

        <View style={styles.menuList}>
          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.7}
            onPress={() => {
             
              navigation.navigate('AddProduct')
               onClose()
            }}
          >
            <View style={styles.iconBox}>
              <MaterialCommunityIcons name='plus-box-outline' size={22} color="#1a3c8f" />
            </View>
            <Text style={styles.menuLabel}>Add Product</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.7}
            onPress={() => {
              navigation.navigate('Visits')
              onClose()
            }}
          >
            <View style={styles.iconBox}>
              <MaterialCommunityIcons name='map-marker-outline' size={22} color="#1a3c8f" />
            </View>
            <Text style={styles.menuLabel}>Visits</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.7}
            onPress={() => {
              navigation.navigate('BeatDay')
              onClose()
            }}
          >
            <View style={styles.iconBox}>
              <MaterialCommunityIcons name='calendar' size={22} color="#1a3c8f" />
            </View>
            <Text style={styles.menuLabel}>Beat Day</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.menuItem}
            activeOpacity={0.7}
            onPress={() => {
              navigation.navigate('CalendarAndTabs')
              onClose()
            }}
          >
            <View style={styles.iconBox}>
              <MaterialCommunityIcons name='calendar-today' size={22} color="#1a3c8f" />
            </View>
            <Text style={styles.menuLabel}>Calendar and Tabs</Text>
          </TouchableOpacity>
        </View>

        
        <View style={styles.footer}>
          <TouchableOpacity style={styles.footerRow} activeOpacity={0.7}>
            <MaterialCommunityIcons name="logout" size={20} color="#e53935" style={{ marginRight: 12 }} />
            <Text style={{ fontSize: 15, fontWeight: "600", color: "#e53935" }}>Logout</Text>
          </TouchableOpacity>
          <View style={styles.pill} />
        </View>

      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  drawer: {
    position: "absolute",
    right: 0, top: 0, bottom: 0,
    width: DRAWER_WIDTH,
    backgroundColor: "#fff",
    elevation: 20,
    shadowColor: "#000",
    shadowOffset: { width: -3, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  header: {
    backgroundColor: "#1a3c8f",
    paddingTop: Platform.OS === "android" ? (StatusBar.currentHeight || 24) + 10 : 54,
    paddingBottom: 20,
    paddingHorizontal: 18,
    borderBottomLeftRadius: 30,
  },
  logoRow: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  logoCircle: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: "#fff", alignItems: "center", justifyContent: "center", marginRight: 8,
  },
  logoText: { color: "#fff", fontSize: 22, fontWeight: "700" },
  userCard: { backgroundColor: "rgba(255,255,255,0.15)", borderRadius: 10, padding: 14 },
  userName: { color: "#fff", fontSize: 16, fontWeight: "700", marginBottom: 6 },
  userInfo: { color: "rgba(255,255,255,0.85)", fontSize: 12.5, lineHeight: 19 },
  menuList: { flex: 1, paddingHorizontal: 14, paddingTop: 14 },
  menuItem: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#fff", borderRadius: 12,
    borderWidth: 1, borderColor: "#e8edf8",
    paddingVertical: 15, paddingHorizontal: 12,
    marginVertical: 5, elevation: 2,
    shadowColor: "#000", shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 3,
  },
  iconBox: {
    width: 38, height: 38, borderRadius: 8,
    backgroundColor: "#eef1fb",
    alignItems: "center", justifyContent: "center", marginRight: 14,
  },
  menuLabel: { fontSize: 15, fontWeight: "600", color: "#1a1a2e" },
  footer: { paddingHorizontal: 18, paddingBottom: 14, borderTopWidth: 1, borderTopColor: "#eee" },
  footerRow: { flexDirection: "row", alignItems: "center", paddingVertical: 14 },
  pill: { width: 40, height: 4, borderRadius: 2, backgroundColor: "#ddd", alignSelf: "center", marginTop: 6 },
});