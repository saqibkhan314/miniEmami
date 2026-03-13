import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomTabs from './BottomTabs';
import HomeScreen from '../screens/HomeScreen';
import BeatPlanScreen from '../screens/BeatPlanScreen';

import { useState } from 'react';
import { CustomDrawer } from '../components/CustomDrawer';
import AddProductScreen from '../screens/AddProductScreen';
import BeatDayScreen from '../screens/BeatDayScreen';
import AddVisitScreen from '../screens/AddVisitScreen';
import OutletDetails from '../screens/OutletDetailScreen';
import OutletDetailScreen from '../screens/OutletDetailScreen';
import AddToCartScreen from '../screens/AddToCartScreen';
import OrderHistoryScreen from '../screens/OrderHistoryScreen';
import TakeOrderScreen from '../screens/TakeOrderScreen';
import CalendarAndTabsScreen from '../screens/CalendarAndTabsScreen'

const Stack = createNativeStackNavigator();
const Routes = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Main">
          {props => (
            <BottomTabs {...props} openDrawer={() => setDrawerOpen(true)} />
          )}
        </Stack.Screen>

        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="BeatPlan" component={BeatPlanScreen} />
        <Stack.Screen name="AddProduct" component={AddProductScreen} />
        <Stack.Screen name="BeatDay" component={BeatDayScreen} />
        <Stack.Screen name="Visits" component={AddVisitScreen} />
        <Stack.Screen name="OutletDetails" component={OutletDetailScreen} />
        <Stack.Screen name="AddToCart" component={AddToCartScreen} />
        <Stack.Screen name="OrderHistory" component={OrderHistoryScreen} />
        <Stack.Screen name="TakeOrder" component={TakeOrderScreen} />
        <Stack.Screen name="CalendarAndTabs" component={CalendarAndTabsScreen} />
      </Stack.Navigator>

      <CustomDrawer
        visible={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        // user={user}
      />
    </NavigationContainer>
  );
};

export default Routes;
