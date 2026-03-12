import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Icon from "react-native-vector-icons/Ionicons";
import { useNavigation } from '@react-navigation/native';
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

export const Header = ({title,onBack}) => {

     const navigation = useNavigation()

   const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    navigation.goBack();
  };
  return (
    <View style={styles.container}>
      {/* <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
       */}
    
      {/* <View style={styles.redBackground}> */}
        
        <View style={styles.safeArea}>

          <View style={styles.headerContent}>
            <View style={styles.logoRow}>
                        <View style={styles.logoCircle}>
                          <MaterialCommunityIcons name="fire" size={22} color="#f97316" />
                        </View>
                        <Text style={styles.logoText}>
                          <Text style={{ color: "#ffffff" }}>Emami</Text>
                          {/* <Text style={{ color: "#f97316" }}>*</Text> */}
                        </Text>
                      </View>
            <View style={styles.row}>
              <TouchableOpacity
                onPress={handleBack}
                style={styles.backBtn}
                activeOpacity={0.7}
              >
                <Icon name="arrow-back" size={24} color="#ffffff" />
              </TouchableOpacity>

              <Text style={styles.title}>{title}</Text>

             
              <View style={styles.spacer} />
            </View>
          </View>
        </View>

      {/* </View> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F5F5F5", 
  },
  
  safeArea: {
    backgroundColor: "#1a3c8f",
    borderBottomLeftRadius: 22, 
    borderBottomRightRadius: 22,
    padding:6,
    paddingTop: 40
    
  },
  headerContent: {
    backgroundColor: "#1a3c8f",
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
    height: 70, 
    justifyContent: 'center',
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
   // width: 80
   paddingBottom: 20
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  title: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "500",
    textAlign: "center",
    flex: 1,
  },
  spacer: {
    width: 40,
  },
   logoRow: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  logoCircle: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: "#fff", alignItems: "center", justifyContent: "center", marginRight: 8,
  },
  logoText: { color: "#fff", fontSize: 22, fontWeight: "700" },
});