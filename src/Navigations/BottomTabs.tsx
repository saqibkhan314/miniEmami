import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import BeatPlanScreen from "../screens/BeatPlanScreen";
import React from "react";
import Icon from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
//import MenuScreen from "../screens/MenuScreen";
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const Tab = createBottomTabNavigator();

const BottomTabs = ({openDrawer }) => {
  return (
   <Tab.Navigator
      screenOptions={{
         // Hides the "Home", "Message" text
        headerShown: false,
      }}
    >
    <Tab.Screen 
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Icon
              name="home"
              size={24}
              color={focused ? '#000592' : '#ccc'} 
            />
          ),
        }}
    />
    <Tab.Screen
        name="Beat"
        component={BeatPlanScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            // <Icon
            //   name="calendar" // another FontAwesome icon
            //   size={24}
            //   
            // />

            <Ionicons name="calendar" color={focused ? '#000592' : '#ccc'} size={24} />

          ),
        }}
      />
    <Tab.Screen
        name="Menu"
        component={() => null}
        options={{
          tabBarIcon: ({ focused }) => (
            // <Icon
            //   name="calendar" // another FontAwesome icon
            //   size={24}
            //   
            // />

           <MaterialCommunityIcons name="account-circle" color={focused ? '#000592' : '#ccc'} size={24} />

          ),
        }}

        listeners={{
            tabPress: (e) => {
                e.preventDefault();
                openDrawer()
            }
        }}
      />
  </Tab.Navigator>
  )
}

export default BottomTabs




