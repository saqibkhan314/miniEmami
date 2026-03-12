import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { Header } from '../components/Header';
import AddVisitsModal from '../components/VisitsComponent/AddVisitsModal';
import { getAllBeats } from '../services/BeatServices';
import { deleteVisit, getAllVisits } from '../services/VisitServices';
import VisitCard from '../components/VisitsComponent/VisitCard';

const AddVisitScreen = () => {
  const [showVisitsModal, setShowVisitsModal] = useState(false);
  const [visitName, setVisitName] = useState('');
  const [beatsAvailable, setBeatsAvailable] = useState([]);
  const [visits, setVisits] = useState([]);
  const [selectedVisit, setSelectedVisit] = useState(null);
  const [selectedBeat, setSelectedBeat] = useState(null);

  const [ownerNumber, setOwnerNumber] = useState('');
  const [visitLat, setVisitLat] = useState('');
  const [visitLong, setVisitLong] = useState('');
  const [visitClass, setVisitClass] = useState('');
  const [visitChannel, setVisitChannel] = useState('');
  const [visitSubChannel, setVisitSubChannel] = useState('');
  const [visitAddress, setVisitAddress] = useState('');
  const [visitStatus, setVisitStatus] = useState('');

  const handleVisitPress = visit => {
    setSelectedVisit(visit);
    setShowVisitsModal(true);
  };

  const handleDeleteVisit = async visit => {
    await deleteVisit(visit);

    setVisits(prev => prev.filter(v => v.id !== visit.id));
  };

  const fetchVisits = async () => {
    const data = await getAllVisits();
    setVisits(data);
  };

  const fetchBeats = async () => {
    const beats = await getAllBeats();
    setBeatsAvailable(beats);
  };

  useEffect(() => {
    fetchBeats();
    fetchVisits();
  }, []);

  useEffect(() => {
    console.log(
      'beatsAvailable in add visits screen ======>>>>> ',
      beatsAvailable,
    );
  }, [beatsAvailable]);

  return (
    <View style={styles.container}>
      <Header title="Add Visits" />

      {/* <FlatList
  data={visits}
  keyExtractor={(item)=>item.id}
  renderItem={({item})=>{

    const beat = beatsAvailable.find(
      b => b._raw.Beat_SF_Id === item.beatId
    )

    return (
      <VisitCard
        visitName={item.visitName}
        beatName={beat?._raw.Beatday_Name}
      />
    )
  }}
/> */}

      <FlatList
        data={visits}
      //  numColumns={2}
        keyExtractor={item => item.id}
        renderItem={({ item }) => {
          const beat = beatsAvailable.find(
            b => b._raw.Beat_SF_Id === item.beatId,
          );

          return (
            <VisitCard
              visit={item}
              beatName={beat?._raw.Beatday_Name}
              onDelete={handleDeleteVisit}
              onPress={handleVisitPress}
            />
          );
        }}
         contentContainerStyle={{ paddingBottom: 100 }}
      />
      <AddVisitsModal
        visible={showVisitsModal}
        onClose={() => setShowVisitsModal(false)}
        setVisitName={setVisitName}
        visitName={visitName}
        beatsAvailable={beatsAvailable}
        onVisitAdded={fetchVisits}
        visit={selectedVisit}
        selectedBeat={selectedBeat}
        setSelectedBeat={setSelectedBeat}
        ownerNumber={ownerNumber}
        setOwnerNumber={setOwnerNumber}
        visitLat={visitLat}
        setVisitLat={setVisitLat}
        visitLong={visitLong}
        setVisitLong={setVisitLong}
        visitClass={visitClass}
        setVisitClass={setVisitClass}
        visitChannel={visitChannel}
        setVisitChannel={setVisitChannel}
        visitSubChannel={visitSubChannel}
        setVisitSubChannel={setVisitSubChannel}
        visitAddress={visitAddress}
        setVisitAddress={setVisitAddress}
        visitStatus={visitStatus}
        setVisitStatus={setVisitStatus}
      />
      <TouchableOpacity
        style={styles.addBeatDayBtn}
        onPress={() => {
          setVisitName('');
          setOwnerNumber('');
          setSelectedBeat(null);
          setVisitLat('');
          setVisitLong('');
          setVisitClass('');
          setVisitSubChannel('');
          setVisitAddress('');
          setVisitStatus('');
           setSelectedVisit(null);
          setShowVisitsModal(true);
        }}
      >
        <Text style={{ color: 'white', fontSize: 18 }}>Add Visits</Text>
      </TouchableOpacity>
    </View>
  );
};

export default AddVisitScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  addBeatDayBtn: {
    width: '90%',
    bottom: 30,
    height: 60,
    backgroundColor: '#1a3c8f',
    position: 'absolute',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
  },
});
