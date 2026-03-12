import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Collection from '../components/Collection';
import TakeOrder from '../components/TakeOrder';
import Zocial from 'react-native-vector-icons/Zocial';
import CheckInModal from '../components/BeatComponents/CheckInModal';
import CheckOutModal from '../components/BeatComponents/CheckOutModal';

const BLUE = '#2351C1';

const OutletDetailScreen = ({ route, navigation }: any) => {
 

  const { visit, onCheckIn, onCheckOut, status, hasActiveVisit } = route.params;
  const [activeTab, setActiveTab] = useState('details');
  const [screenStatus, setScreenStatus] = useState(status ?? visit?.Visit_Status);
  const [showCheckInModal, setShowCheckInModal] = useState(false);
  const [showCheckOutModal, setShowCheckOutModal] = useState(false);

  const currentStatus = screenStatus;

  console.log('currentStatus =====>>>>> ', currentStatus);
  

  const isThisVisitInProgress = currentStatus === 'progress';

const isCheckInDisabled =
  hasActiveVisit && !isThisVisitInProgress;


  const formatFullDate = () => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    return `${yyyy}/${mm}/${dd}`;
  };



  console.log('visits in oulet order screen ====>>>>>> ', visit);
  console.log('visits id in oulet order screen ====>>>>>> ', visit.id);

  const visitId = visit.id;


 

  return (
    <View style={styles.safe}>
      <StatusBar backgroundColor={BLUE} barStyle="light-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Outlets</Text>
        <TouchableOpacity>
          <Icon name="shopping-cart" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      
      
        <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={{ flex: 1 }}>
                <View
                  style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}
                >
                  <Text style={styles.name}>{visit.Visit_Name}</Text>
                  <Icon name="check-circle" size={18} color="#22c55e" />
                </View>
                <Text style={styles.code}>(#{visit.id})</Text>
                {/* <Text style={styles.code}>(#{visit.})</Text> */}
              </View>
              <TouchableOpacity style={styles.phoneBtn}>
                <Icon name="phone" size={20} color={BLUE} />
              </TouchableOpacity>
            </View>

            <View style={styles.badgeRow}>
              <View style={styles.badgeGrey}>
                <Text style={styles.badgeGreyText}>Class: B</Text>
              </View>
              <View style={styles.badgeGreen}>
                <Text style={styles.badgeGreenText}>Status: Planned</Text>
              </View>
              {/* {currentStatus === 'progress' ? (
                <TouchableOpacity
                  style={styles.checkOut}
                  onPress={() => onCheckOut?.(visit.id)}
                >
                  <Text style={styles.checkOutText}>Check Out</Text>
                </TouchableOpacity>
              ) : currentStatus === 'upcoming' ? <TouchableOpacity
                  style={styles.checkOut}
                  onPress={() => setShowCheckInModal(true)}
                >
                  <Text style={styles.checkOutText}>Check In</Text>
                </TouchableOpacity> : null} */}

                {/* {currentStatus === 'progress' ? (
 

  <TouchableOpacity
  style={styles.checkOut}
  onPress={() => setShowCheckOutModal(true)}
>
  <Text style={styles.checkOutText}>Check Out</Text>
</TouchableOpacity>

) : currentStatus === 'upcoming' ? (
  <TouchableOpacity
    style={[
      styles.checkOut,
      isCheckInDisabled && styles.disabledCheckIn,
    ]}
    onPress={() => setShowCheckInModal(true)}
    disabled={isCheckInDisabled}
  >
    <Text style={styles.checkOutText}>Check In</Text>
  </TouchableOpacity>
) : null} */}


                  {currentStatus === 'progress' ? (
  <TouchableOpacity
    style={styles.checkOut}
    onPress={() => setShowCheckOutModal(true)}
  >
    <Text style={styles.checkOutText}>Check Out</Text>
  </TouchableOpacity>
) : currentStatus === 'upcoming' ? (
  <TouchableOpacity
    style={[
      styles.checkOut,
      isCheckInDisabled && styles.disabledCheckIn,
    ]}
    onPress={() => setShowCheckInModal(true)}
    disabled={isCheckInDisabled}
  >
    <Text style={styles.checkOutText}>Check In</Text>
  </TouchableOpacity>
) : null}


            </View>

            <View style={styles.divider} />

            <View style={styles.infoRow}>
              <InfoItem
                icon="account-balance-wallet"
                label="Credit Limit"
                value="₹1,00,000"
              />
              <View style={{ marginLeft: 40 }}>
                <Text style={styles.label}>
                  Credit Days <Text style={styles.value}>15 Days</Text>
                </Text>
              </View>
            </View>

            <InfoItem
              icon="place"
              label="Address"
              value={visit.Visit_Address}
              style={{ marginTop: 14 }}
            />

            <View style={styles.infoRow2}>
              <InfoItem
                icon="person"
                label="Last Ordered"
                value="11 Feb 26, 10:54 AM"
                style={{ flex: 1 }}
              />
              <View style={{ flex: 1, paddingLeft: 8 }}>
                <Text style={styles.label}>Distributor</Text>
                <Text style={styles.value}>Sumit Traders (#100631)</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.storeRow}>
              <View style={styles.iconBox}>
                <Icon name="store" size={18} color="#666" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.label}>Store Details</Text>
                <Text style={styles.storeTap}>Tap to see more details</Text>
              </View>
              <View style={styles.chevronBtn}>
                <Icon name="chevron-right" size={22} color={BLUE} />
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.grid}>
          
            <TouchableOpacity  style={styles.gridItem}
              onPress={() => navigation.navigate('OrderHistory', {visitId})}
            >
              <View style={styles.gridIcon}>
                <Icon name='history' size={22} color={BLUE} />
              </View>
              <Text style={styles.gridLabel}>Order History</Text>
            </TouchableOpacity>

          
          <TouchableOpacity  style={[currentStatus === 'upcoming' ? styles.disableTakeOrder : styles.gridItem]} 
            onPress={() => navigation.navigate('TakeOrder', { visit })}

            disabled={currentStatus === 'upcoming'}
            >
              <View style={styles.gridIcon}>
                <Zocial name="cart"  size={24} color={BLUE} />
              </View>
              <Text style={styles.gridLabel}>Take Order</Text>
            </TouchableOpacity>
          
        </View>

          <View style={{ height: 30 }} />
        </ScrollView>

      <CheckInModal
        visible={showCheckInModal}
        fullDate={formatFullDate()}
        address={visit?.Visit_Address}
        onClose={() => setShowCheckInModal(false)}
        onConfirm={() => {
          onCheckIn?.(visit.id);
          setShowCheckInModal(false);
          setScreenStatus('progress');
        }}
      />

      

        {/* <CheckOutModal
  visible={showCheckOutModal}
  fullDate={formatFullDate()}
  address={visit?.Visit_Address}
  onClose={() => setShowCheckOutModal(false)}
  onConfirm={() => {
    onCheckOut?.(visit.id);
    setShowCheckOutModal(false);
  }}
/> */}

          <CheckOutModal
  visible={showCheckOutModal}
  fullDate={formatFullDate()}
  address={visit?.Visit_Address}
  onClose={() => setShowCheckOutModal(false)}
  onConfirm={() => {
    onCheckOut?.(visit.id);
    setShowCheckOutModal(false);
    setScreenStatus('completed');
  }}
/>



      

      {activeTab === 'collections' && <Collection visit={visit} />}

      {activeTab === 'takeOrder' && <TakeOrder visit={visit} />}
    </View>
  );
};
const InfoItem = ({ icon, label, value, style }: any) => (
  <View style={[{ flexDirection: 'row', alignItems: 'flex-start' }, style]}>
    <View style={styles.iconBox}>
      <Icon name={icon} size={18} color="#666" />
    </View>
    <View style={{ flex: 1 }}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  </View>
);

export default OutletDetailScreen;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: BLUE,
  },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: BLUE,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    paddingRight: 230,
  },

  /* Tabs */
  tabBar: {
    flexDirection: 'row',
    backgroundColor: BLUE,
    paddingHorizontal: 16,
    gap: 20,
    paddingLeft: 40,
  },
  tab: {
    paddingVertical: 10,
    paddingHorizontal: 18,
  },
  tabActive: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    alignItems: 'center',
  },
  tabText: {
    color: 'rgba(255,255,255,0.65)',
    fontSize: 14,
  },
  tabTextActive: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  tabDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#fff',
    marginTop: 4,
  },

  /* Body */
  body: {
    flex: 1,
    backgroundColor: '#f1f3f8',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 14,
    paddingHorizontal: 10,
  },

  /* Card */
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 10,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111',
  },
  code: {
    fontSize: 13,
    color: '#777',
    marginTop: 1,
  },
  phoneBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#e8eeff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Badges */
  badgeRow: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 8,
  },
  badgeGrey: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeGreyText: {
    fontSize: 13,
    color: '#333',
  },
  badgeGreen: {
    backgroundColor: '#d4f5e2',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeGreenText: {
    fontSize: 13,
    color: '#1a7a45',
    fontWeight: '500',
  },

  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 14,
  },

  /* Info rows */
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',

    width: 120,
  },
  infoRow2: {
    flexDirection: 'row',
    marginTop: 14,
    alignItems: 'flex-start',
  },
  iconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#f0f2f8',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    marginTop: 2,
  },
  label: {
    fontSize: 12,
    color: '#888',
    marginBottom: 2,
    // marginLeft: 10
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111',
  },

  /* Store Details row */
  storeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
  },
  storeTap: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111',
  },
  chevronBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e8eeff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Action grid */
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 14,
    gap: 10,
  },
  gridItem: {
    width: '30.5%',
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },

  disableTakeOrder : {
     width: '30.5%',
    backgroundColor: '#dddcdc',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  gridIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#e8eeff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  gridLabel: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
    lineHeight: 16,
  },
  checkOut: {
    marginLeft: 2,
    backgroundColor: '#1a3c8f',
    height: 30,
    width: 90,
    borderRadius: 20,
    //marginTop: 3,
  },

  checkOutText: {
    color: '#fff',
    fontWeight: 400,
    textAlign: 'center',
    paddingTop: 5,
  },
  disabledCheckIn: {
  backgroundColor: '#cccccc',
  opacity: 0.6,
},

});
