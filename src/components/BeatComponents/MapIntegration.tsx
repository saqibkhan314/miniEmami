import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import MapView, { Marker } from 'react-native-maps';
import { getAllBeats, getBeatByDate } from '../../services/BeatServices';
import {
  getVisitsByBeatId,
  getVisitsBySelectedDate,
  swapVisitsBetweenBeats,
  updateVisitStatusById,
} from '../../services/VisitServices';
import BeatsVisitCard from './BeatsVisitCard';
import InProgressVisits from './InProgressVisits';
import CompletedVisits from './CompletedVisits';
import Icon from 'react-native-vector-icons/Icon';
import { getAllOrders } from '../../services/OrderService';
import { useFocusEffect } from '@react-navigation/native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const MapIntegration = ({ selectedDate, todayDate }) => {
  const [mapType, setMapType] = useState<'standard' | 'satellite'>('standard');
  const [selectedDateBeats, setSelectedDateBeats] = useState<any[]>([]);
  const [visitLength, setVisitLength] = useState(0);
  const [allVisitData, setAllVisitsData] = useState([]);
  const [activeTab, setActiveTab] = useState('upcoming');
  const [refreshKey, setRefreshKey] = useState(0);

  const [showAdHocModal, setShowAdHocModal] = useState(false);
  const [orderOutletCount, setOrderOutletCount] = useState(0);
  const [orderedVisitIds, setOrderedVisitIds] = useState<Set<string>>(new Set());

  const [adHocBeatOptions, setAdHocBeatOptions] = useState([]);
  const [expandedBeatId, setExpandedBeatId] = useState(null);
  const [selectedAdHocVisits, setSelectedAdHocVisits] = useState<string[]>([]);

  const [addedAdHocVisitIds, setAddedAdHocVisitIds] = useState<string[]>([]);
  const [showChangeBeatModal, setShowChangeBeatModal] = useState(false);
const [changeBeatOptions, setChangeBeatOptions] = useState([]);
const [selectedChangeBeatId, setSelectedChangeBeatId] = useState<string | null>(null);


const mapRef = useRef(null);

const [selectedVisitMarker, setSelectedVisitMarker] = useState(null);

// const handleLocationPress = visit => {
//   console.log('visit from location button =====>>>>> ', visit);

//   const latitude = Number(visit?.Visit_Lat);
//   const longitude = Number(visit?.Visit_Long);

//   console.log('latitude =====>>>>> ', latitude);
//   console.log('longitude =====>>>>> ', longitude);

//   if (isNaN(latitude) || isNaN(longitude)) {
//     console.log('Invalid lat long for this visit');
//     return;
//   }

//   const region = {
//     latitude,
//     longitude,
//     latitudeDelta: 0.01,
//     longitudeDelta: 0.01,
//   };

//   setSelectedVisitMarker({
//     latitude,
//     longitude,
//     title: visit?.Visit_Name,
//     description: visit?.Visit_Address,
//   });

//   mapRef.current?.animateToRegion(region, 1000);
// };


  const handleLocationPress = (location) => {

    console.log('location.lat ====>>>> ',location.latitude);
    console.log('location.long ====>>>> ',location.longitude);
    console.log('location.Name ====>>>> ',location.Name);
    console.log('location.Address ====>>>> ',location.Address);
    

    setSelectedVisitMarker({

     latitude: Number(location.latitude),
    longitude: Number(location.longitude),
    title: location.Name,
    description: location.Address,
  });
    mapRef.current?.animateToRegion({
    latitude: location.latitude,
    longitude: location.longitude,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  }, 1000);
  }


  const loadAdHocBeatVisits = async () => {
    const beats = await getAllBeats();
    const currentDate = toDbDate(selectedDate);
    const addedIdsSet = new Set(addedAdHocVisitIds);

    const filteredBeats = beats.filter(
      beat => beat?._raw?.Beatday_Date !== currentDate,
    );

    const beatOptions = await Promise.all(
      filteredBeats.map(async beat => {
        const beatId = beat?.beatSFId ?? beat?._raw?.Beat_SF_Id;
        const visits = await getVisitsByBeatId(beatId);

        const normalizedVisits = visits
          .map(v => {
            const raw = v?._raw ?? v;
            return {
              ...raw,
              id: String(raw.id ?? v.id),
            };
          })
          .filter(visit => !addedIdsSet.has(String(visit.id)));

        return {
          id: String(beat.id),
          beatId,
          beatName: beat?.beatName ?? beat?._raw?.Beatday_Name,
          visits: normalizedVisits,
        };
      }),
    );

    setAdHocBeatOptions(beatOptions.filter(beat => beat.visits.length > 0));
  };

  const loadOrderOutletCount = async (visits = allVisitData) => {
    try {
      if (!visits || visits.length === 0) {
        setOrderOutletCount(0);
        setOrderedVisitIds(new Set());
        return;
      }

      const visitOrderEntries = await Promise.all(
        visits.map(async visit => {
          const visitId = String(visit.id);
          const orders = await getAllOrders(visitId);
          return [visitId, orders.length > 0] as const;
        }),
      );

      const orderedIds = new Set(
        visitOrderEntries
          .filter(([, hasOrders]) => hasOrders)
          .map(([visitId]) => visitId),
      );

      const completedVisitIds = new Set(
        visits
          .filter(v => v.Visit_Status === 'completed')
          .map(v => String(v.id)),
      );

      const orderedCompletedVisitIds = new Set(
        [...orderedIds].filter(visitId => completedVisitIds.has(visitId)),
      );

      setOrderedVisitIds(orderedIds);

      setOrderOutletCount(orderedCompletedVisitIds.size);
    } catch (error) {
      console.log('loadOrderOutletCount error =====>>>>', error);
    }
  };

  const loadChangeBeatOptions = async () => {
  const beats = await getAllBeats();
  const currentDate = toDbDate(selectedDate);

  const filteredBeats = beats.filter(
    beat => beat?._raw?.Beatday_Date !== currentDate
  );

  const options = filteredBeats.map(beat => ({
    id: String(beat.id),
    beatId: beat?.beatSFId ?? beat?._raw?.Beat_SF_Id,
    beatName: beat?.beatName ?? beat?._raw?.Beatday_Name,
    beatDate: beat?.beatDate ?? beat?._raw?.Beatday_Date,
  }));

  setChangeBeatOptions(options);
};


  const handleSubmitChangeBeat = async () => {
  if (!selectedChangeBeatId) {
    return;
  }

  const currentBeat = selectedDateBeats?.[0];
  const selectedBeat = changeBeatOptions.find(
    beat => beat.id === selectedChangeBeatId
  );

  if (!currentBeat || !selectedBeat) {
    return;
  }

  const currentBeatId = currentBeat?.beatSFId ?? currentBeat?._raw?.Beat_SF_Id;
  const targetBeatId = selectedBeat.beatId;

  await swapVisitsBetweenBeats(currentBeatId, targetBeatId);

  setShowChangeBeatModal(false);
  setSelectedChangeBeatId(null);

  const fullDate = toDbDate(selectedDate);
  const visits = await getVisitsBySelectedDate(fullDate);
  const mappedVisits = (visits ?? []).map(v => v?._raw).filter(Boolean);

  setAllVisitsData(mappedVisits);
  setVisitLength(mappedVisits.length);
  setRefreshKey(prev => prev + 1);
};

  const toDbDate = (dayValue: number | string) => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(dayValue).padStart(2, '0');
    return `${yyyy}/${mm}/${dd}`;
  };

  const fetchSelectedDateBeat = async () => {
    if (!selectedDate) {
      setSelectedDateBeats([]);
      return;
    }

    const fullDate = toDbDate(selectedDate);
    const beats = await getBeatByDate(fullDate);
    setSelectedDateBeats(beats);
  };

  useEffect(() => {
    fetchSelectedDateBeat();
  }, [selectedDate]);

  const loadVisitsForSelectedDate = async dateValue => {
    if (!dateValue) {
      setAllVisitsData([]);
      setVisitLength(0);
      await loadOrderOutletCount([]);
      return;
    }

    const fullDate = toDbDate(dateValue);
    const visits = await getVisitsBySelectedDate(fullDate);
    const mappedVisits = (visits ?? []).map(v => v?._raw).filter(Boolean);

    setAllVisitsData(mappedVisits);
    setVisitLength(mappedVisits.length);
    await loadOrderOutletCount(mappedVisits);
  };

  useFocusEffect(
    useCallback(() => {
      loadVisitsForSelectedDate(selectedDate);
    }, [selectedDate]),
  );

  const handleCheckIn = async visitId => {
    console.log('Checking in visit:', visitId);
    console.log(
      'Before update:',
      allVisitData.find(v => v.id === visitId)?.Visit_Status,
    );

    const updated = allVisitData.map(v =>
      v.id === visitId ? { ...v, Visit_Status: 'progress' } : v,
    );

    console.log(
      'After update:',
      updated.find(v => v.id === visitId)?.Visit_Status,
    );
    setAllVisitsData(updated);
    setRefreshKey(prev => prev + 1);

    try {
      await updateVisitStatusById(visitId, 'progress');
    } catch (error) {
      console.log('handleCheckIn error =====>>>>', error);
      await loadVisitsForSelectedDate(selectedDate);
    }
  };

  const handleCheckOut = async visitId => {
    const updated = allVisitData.map(v => {
      if (v.id === visitId) {
        return { ...v, Visit_Status: 'completed' };
      }
      return v;
    });

    setAllVisitsData(updated);
    setRefreshKey(prev => prev + 1);

    try {
      await updateVisitStatusById(visitId, 'completed');
      await loadOrderOutletCount(updated);
    } catch (error) {
      console.log('handleCheckOut error =====>>>>', error);
      await loadVisitsForSelectedDate(selectedDate);
    }
  };

  const handleSubmitAdHocVisits = () => {
    const selectedIds = new Set(selectedAdHocVisits);
    const existingIds = new Set(allVisitData.map(v => String(v.id)));

    const selectedVisitsToAdd = adHocBeatOptions
      .flatMap(beat => beat.visits)
      .filter(visit => selectedIds.has(String(visit.id)))
      .filter(visit => !existingIds.has(String(visit.id)))
      .map(visit => ({
        ...visit,
        Visit_Status: 'upcoming',
      }));

    if (selectedVisitsToAdd.length === 0) {
      return;
    }

    setAllVisitsData(prev => [...prev, ...selectedVisitsToAdd]);
    setVisitLength(prev => prev + selectedVisitsToAdd.length);
    setRefreshKey(prev => prev + 1);

    setAddedAdHocVisitIds(prev => [
      ...prev,
      ...selectedVisitsToAdd.map(visit => String(visit.id)),
    ]);

    setAdHocBeatOptions(prev =>
      prev
        .map(beat => ({
          ...beat,
          visits: beat.visits.filter(
            visit => !selectedIds.has(String(visit.id)),
          ),
        }))
        .filter(beat => beat.visits.length > 0),
    );

    setSelectedAdHocVisits([]);
    setExpandedBeatId(null);
    setShowAdHocModal(false);
  };

  useEffect(() => {
    loadVisitsForSelectedDate(selectedDate);
  }, [selectedDate]);

  const fullDate = toDbDate(selectedDate);

  const upcomingVisits = allVisitData.filter(
    v => v.Visit_Status !== 'progress' && v.Visit_Status !== 'completed',
  );
  const inProgressVisits = allVisitData.filter(
    v => v.Visit_Status === 'progress',
  );
  const completedVisits = allVisitData.filter(
    v => v.Visit_Status === 'completed',
  );

  console.log('Upcoming visits count:', upcomingVisits.length);
  console.log('In progress visits count:', inProgressVisits.length);
  console.log('completedVisits visits count:', completedVisits.length);

  const hasActiveVisit = inProgressVisits.length > 0;

  console.log(
    'selectedDateBeats?.[0]?.beatName =====>>>> ',
    selectedDateBeats?.[0]?.beatName,
  );

  const toggleAdHocVisit = (visitId: string) => {
    setSelectedAdHocVisits(prev =>
      prev.includes(visitId)
        ? prev.filter(id => id !== visitId)
        : [...prev, visitId],
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.buttonRow}>
        {/* <TouchableOpacity
          disabled={
            selectedDate !== todayDate ||
            inProgressVisits.length !== 0 ||
            completedVisits.length !== 0
          }
          style={[
            styles.btn,
            selectedDate !== todayDate ||
            inProgressVisits.length !== 0 ||
            completedVisits.length !== 0
              ? styles.disableBtn
              : styles.activeBtn,
          ]}
        >
          <Text style={styles.btnText}>Change Beat</Text>
        </TouchableOpacity> */}

        <TouchableOpacity
  disabled={
    selectedDate !== todayDate ||
    inProgressVisits.length !== 0 ||
    completedVisits.length !== 0
  }
  style={[
    styles.btn,
    selectedDate !== todayDate ||
    inProgressVisits.length !== 0 ||
    completedVisits.length !== 0
      ? styles.disableBtn
      : styles.activeBtn,
  ]}
  onPress={async () => {
    await loadChangeBeatOptions();
    setSelectedChangeBeatId(null);
    setShowChangeBeatModal(true);
  }}
>
  <Text style={styles.btnText}>Change Beat</Text>
</TouchableOpacity>


        <TouchableOpacity
          disabled={selectedDate !== todayDate}
          style={[
            styles.btn,
            selectedDate === todayDate ? styles.activeBtn : styles.disableBtn,
          ]}
          // onPress={() => {

          //   setShowAdHocModal(true);
          // }}
          onPress={async () => {
            await loadAdHocBeatVisits();
            setSelectedAdHocVisits([]);
            setExpandedBeatId(null);
            setShowAdHocModal(true);
          }}
        >
          <Text style={styles.btnText}>Ad-Hoc Visit</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <View>
          {/* <MapView
            style={styles.map}
            mapType={mapType}
            userInterfaceStyle="light"
            initialRegion={{
              latitude: 26.9196,
              longitude: 75.7878,
              latitudeDelta: 0.5,
              longitudeDelta: 0.5,
            }}
          >
            <Marker
              draggable
              coordinate={{ latitude: 26.9196, longitude: 75.7878 }}
              onDragEnd={e => alert(JSON.stringify(e.nativeEvent.coordinate))}
              title="Test Marker"
              description="This is a description of the marker"
            />
          </MapView> */}

          <MapView
  ref={mapRef}
  style={styles.map}
  mapType={mapType}
  userInterfaceStyle="light"
  initialRegion={{
    latitude: 26.9196,
    longitude: 75.7878,
    latitudeDelta: 0.5,
    longitudeDelta: 0.5,
  }}
>
  {selectedVisitMarker && (
    <Marker
      coordinate={{
        latitude: selectedVisitMarker.latitude,
        longitude: selectedVisitMarker.longitude,
      }}
      title={selectedVisitMarker.title}
      description={selectedVisitMarker.description}
    />
  )}
</MapView>


          <View style={styles.mapToggle}>
            <TouchableOpacity
              onPress={() => setMapType('standard')}
              style={[
                styles.toggleBtn,
                mapType === 'standard' && styles.toggleActive,
              ]}
            >
              <Text
                style={[
                  styles.toggleText,
                  mapType === 'standard' && styles.toggleTextActive,
                ]}
              >
                Map
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setMapType('satellite')}
              style={[
                styles.toggleBtn,
                mapType === 'satellite' && styles.toggleActive,
              ]}
            >
              <Text
                style={[
                  styles.toggleText,
                  mapType === 'satellite' && styles.toggleTextActive,
                ]}
              >
                Satellite
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.beatName}>
            {selectedDateBeats?.[0]?.beatName}{' '}
            <Text style={styles.beatCode}>(#944)</Text>
          </Text>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{visitLength}</Text>
              <Text style={styles.statLabel}>Outlets</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statItem}>
              {/* <Text style={styles.statValue}>0</Text> */}
              {/* <Text style={styles.statValue}>{orderOutletCount}</Text> */}

              <Text style={styles.statValue}>{orderOutletCount}</Text>

              <Text style={styles.statLabel}>Order Outlet</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>0</Text>
              <Text style={styles.statLabel}>Non-Order Outlet</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          onPress={() => setActiveTab('upcoming')}
          style={[
            styles.tabButton,
            activeTab === 'upcoming' && styles.activeTab,
          ]}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'upcoming' && styles.activeTabText,
            ]}
          >
            Upcoming ({upcomingVisits.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActiveTab('progress')}
          style={[
            styles.tabButton,
            activeTab === 'progress' && styles.activeTab,
          ]}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'progress' && styles.activeTabText,
            ]}
          >
            In Progress ({inProgressVisits.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setActiveTab('completed')}
          style={[
            styles.tabButton,
            activeTab === 'completed' && styles.activeTab,
          ]}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'completed' && styles.activeTabText,
            ]}
          >
            Completed ({completedVisits.length})
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'upcoming' && (
        <FlatList
          key={`upcoming-${refreshKey}`}
          data={upcomingVisits}
          keyExtractor={(item, index) => String(item?.id ?? index)}
          renderItem={({ item }) => (
            <BeatsVisitCard
              visit={item}
              selectedDate={selectedDate}
              todayDate={todayDate}
              fullDate={fullDate}
              onCheckIn={handleCheckIn}
              onCheckOut={handleCheckOut}
              status="upcoming"
              hasActiveVisit={hasActiveVisit}
              onLocationPress={handleLocationPress}
            />
          )}
        />
      )}

      {activeTab === 'progress' && (
        <InProgressVisits
          visits={inProgressVisits}
          onCheckOut={handleCheckOut}
          orderedVisitIds={orderedVisitIds}
          key={`progress-${refreshKey}`} // Add key to force re-render
        />
      )}

      {/* {activeTab === 'completed' && (
        <CompletedVisits 
          key={`completed-${refreshKey}`} // Add key to force re-render
        />
      )} */}

      {activeTab === 'completed' && (
        <CompletedVisits
          visits={completedVisits}
          key={`completed-${refreshKey}`}
        />
      )}

      <Modal
        visible={showAdHocModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowAdHocModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Ad-Hoc Visit Options</Text>
              <TouchableOpacity onPress={() => setShowAdHocModal(false)}>
                <Text style={{ fontSize: 22, color: '#666' }}>×</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={adHocBeatOptions}
              keyExtractor={item => item.id}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => {
                const isExpanded = expandedBeatId === item.id;

                return (
                  <View style={{ marginBottom: 12 }}>
                    <TouchableOpacity
                      style={styles.beatChip}
                      onPress={() =>
                        setExpandedBeatId(isExpanded ? null : item.id)
                      }
                    >
                      <View>
                        <Text style={styles.outletName}>{item.beatName}</Text>
                        <Text style={styles.outletCode}>
                          {item.visits.length} outlets
                        </Text>
                      </View>
                      {/* <Text style={{ fontSize: 18, color: '#666' }}>
                  {isExpanded ? '-' : '+'}
                </Text> */}
                      {isExpanded ? (
                        <MaterialIcons
                          name="arrow-drop-down"
                          color="#000"
                          size={24}
                          style={{ left: 300, bottom: 20 }}
                        />
                      ) : (
                        <MaterialIcons
                          name="arrow-drop-up"
                          color="#000"
                          size={24}
                          style={{ left: 300, bottom: 20 }}
                        />
                      )}
                    </TouchableOpacity>

                    {isExpanded &&
                      item.visits.map(visit => {
                        const checked = selectedAdHocVisits.includes(
                          String(visit.id),
                        );

                        return (
                          <TouchableOpacity
                            key={String(visit.id)}
                            style={styles.outletCard}
                            onPress={() => toggleAdHocVisit(String(visit.id))}
                          >
                            <View
                              style={[
                                styles.checkbox,
                                checked && styles.checkboxSelected,
                              ]}
                            />
                            <View style={{ flex: 1 }}>
                              <Text style={styles.outletName}>
                                {visit.Visit_Name ?? visit.visitName}
                              </Text>
                              {/* <Text style={styles.outletCode}>
                          Party Code: #{visit.id}
                        </Text> */}
                            </View>
                          </TouchableOpacity>
                        );
                      })}
                  </View>
                );
              }}
            />

            <TouchableOpacity
              style={styles.submitBtn}
              onPress={handleSubmitAdHocVisits}
            >
              <Text style={styles.submitText}>Submit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal
  visible={showChangeBeatModal}
  transparent
  animationType="slide"
  onRequestClose={() => setShowChangeBeatModal(false)}
>
  <View style={styles.modalOverlay}>
    <View style={styles.modalContainer}>
      <View style={styles.modalHeader}>
        <Text style={styles.modalTitle}>Change Beat</Text>
        <TouchableOpacity onPress={() => setShowChangeBeatModal(false)}>
          <Text style={{ fontSize: 22, color: '#666' }}>×</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={changeBeatOptions}
        keyExtractor={item => item.id}
        renderItem={({ item }) => {
          const selected = selectedChangeBeatId === item.id;

          return (
            <TouchableOpacity
              style={styles.outletCard}
              onPress={() => setSelectedChangeBeatId(item.id)}
            >
              <View
                style={[
                  styles.checkbox,
                  selected && styles.checkboxSelected,
                ]}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.outletName}>{item.beatName}</Text>
                <Text style={styles.outletCode}>{item.beatDate}</Text>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      <TouchableOpacity
        style={styles.submitBtn}
        onPress={handleSubmitChangeBeat}
      >
        <Text style={styles.submitText}>Submit</Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>

    </View>
  );
};

export default MapIntegration;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 14,
  },
  btn: {
    flex: 1,
    height: 40,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeBtn: {
    backgroundColor: '#1a3c8f',
  },
  disableBtn: {
    backgroundColor: '#aaa',
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },

  card: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    backgroundColor: '#fff',
    overflow: 'hidden',
  },

  map: {
    height: 220,
    width: '100%',
  },

  mapToggle: {
    position: 'absolute',
    top: 10,
    left: 10,
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  toggleBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#fff',
  },
  toggleActive: {
    backgroundColor: '#1a3c8f',
  },
  toggleText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  toggleTextActive: {
    color: '#fff',
  },

  infoCard: {
    padding: 14,
  },
  beatName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1a1a2e',
    marginBottom: 10,
  },
  beatCode: {
    fontSize: 14,
    fontWeight: '400',
    color: '#888',
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a2e',
  },
  statLabel: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
    textAlign: 'center',
  },
  divider: {
    width: 1,
    height: 36,
    backgroundColor: '#e0e0e0',
  },
  all3bttn: {
    flexDirection: 'row',
    gap: 5,
  },
  upcoming: {
    height: 40,
    width: 110,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a3c8f',
    marginTop: 10,
  },

  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },

  tabButton: {
    flex: 1,
    height: 36,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#1a3c8f',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
    backgroundColor: '#fff',
  },

  activeTab: {
    backgroundColor: '#1a3c8f',
  },

  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1a3c8f',
  },

  activeTabText: {
    color: '#fff',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },

  modalContainer: {
    backgroundColor: '#fff',
    padding: 15,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
  },

  beatChip: {
    backgroundColor: '#e3e8ff',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 10,
    marginRight: 10,
    height: 70,
  },

  beatSelected: {
    backgroundColor: '#1e40af',
  },

  beatText: {
    color: '#000',
  },

  outletCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 10,
    marginVertical: 6,
    width: 350,
  },

  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#1e40af',
    borderRadius: 5,
    marginRight: 10,
  },

  checkboxSelected: {
    backgroundColor: '#1e40af',
  },

  outletName: {
    fontWeight: '600',
  },

  outletCode: {
    fontSize: 12,
    color: '#666',
  },

  submitBtn: {
    backgroundColor: '#1e40af',
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
    alignItems: 'center',
  },

  submitText: {
    color: '#fff',
    fontWeight: '600',
  },
});
