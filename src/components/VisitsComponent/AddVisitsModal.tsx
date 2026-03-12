import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Modal,
  ScrollView,
  Alert,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { Dropdown } from 'react-native-element-dropdown';
import { addVisit, updateVisit } from '../../services/VisitServices';

const AddVisitsModal = ({
  visible,
  onClose,
  setVisitName,
  visitName,
  beatsAvailable,
  onVisitAdded,
  visit,
  selectedBeat,
  setSelectedBeat,
  ownerNumber,
  setOwnerNumber,
  visitLat,
  setVisitLat,
  visitLong,
  setVisitLong,
  visitClass,
  setVisitClass,
  visitChannel,
  setVisitChannel,
  visitSubChannel,
  setVisitSubChannel,
  visitAddress,
  setVisitAddress,
  visitStatus,
  setVisitStatus
}) => {
  // const [selectedBeat, setSelectedBeat] = useState(null);

  // const [ownerNumber, setOwnerNumber] = useState('')
  // const [visitLat, setVisitLat] = useState('')
  // const [visitLong, setVisitLong] = useState('')
  // const [visitClass, setVisitClass] = useState('')
  // const [visitChannel, setVisitChannel] = useState('')
  // const [visitSubChannel, setVisitSubChannel] = useState('')
  // const [visitAddress, setVisitAddress] = useState('')
  // const [visitStatus, setVisitStatus] = useState('')

  //  const allBeatsName = beatsAvailable.map(beat => beat._raw.Beatday_Name)
  // console.log('allBeatsName ====>>>>> ', allBeatsName);

  
   const handleAddVisit = async () => {

    console.log('visitName ====>>>> ', visitName);
    console.log('selectedBeat ====>>>> ', selectedBeat);
    console.log('ownerNumber ====>>>> ', ownerNumber);
    console.log('visitLat ====>>>> ', visitLat);
    console.log('visitLong ====>>>> ', visitLong);
    console.log('visitClass ====>>>> ', visitClass);
    console.log('visitSubChannel ====>>>> ', visitSubChannel);
    console.log('visitAddress ====>>>> ', visitAddress);
    console.log('visitStatus ====>>>> ', visitStatus);
    
    if(!visitName || selectedBeat === null || !ownerNumber || !visitLat || !visitLong || !visitClass || !visitSubChannel || !visitAddress || !visitStatus) {
      alert('Please fill all the fields')
      return;
    }

  const visitData = {
    visitName,
    beatId: selectedBeat,
    ownerNumber,
    visitLat,
    visitLong,
    visitClass,
    visitChannel,
    visitSubChannel,
    visitAddress,
    visitStatus
  }

  await addVisit(visitData)

  // setOwnerNumber('') ;
  // setVisitLat('');
  // setVisitLong('');
  // setVisitClass('')
  // setVisitSubChannel('');
  // setVisitAddress('');
  // setVisitStatus('')

  // resetForm()

  onVisitAdded() ;
  
  onClose()

}

//   const resetForm = () => {
//   setVisitName('')
//   setSelectedBeat(null)

//   setOwnerNumber('')
//   setVisitLat('')
//   setVisitLong('')
//   setVisitClass('')
//   setVisitChannel('')
//   setVisitSubChannel('')
//   setVisitAddress('')
//   setVisitStatus('')
// }
  

  const beatOptions = beatsAvailable.map(beat => ({
    label: beat._raw.Beatday_Name,
    value: beat._raw.Beat_SF_Id,
  }));
  useEffect(() => {
    console.log('beatsAvailable in visit MODAL ====>>>>> ', beatsAvailable);
  }, [beatsAvailable]);
  
  useEffect(() => {

  if (visit) {
    setVisitName(visit.visitName)
    setOwnerNumber(visit.ownerNumber)
    setVisitLat(visit.visitLat)
    setVisitLong(visit.visitLong)
    setVisitClass(visit.visitClass)
    setVisitChannel(visit.visitChannel)
    setVisitSubChannel(visit.visitSubChannel)
    setVisitAddress(visit.visitAddress)
    setVisitStatus(visit.visitStatus)
    setSelectedBeat(visit.beatId)
  }

}, [visit])

  const handleSaveVisit = async () => {

  const visitData = {
    visitName,
    beatId: selectedBeat,
    ownerNumber,
    visitLat,
    visitLong,
    visitClass,
    visitChannel,
    visitSubChannel,
    visitAddress,
    visitStatus
  }

  if (visit) {
    await updateVisit(visit, visitData)
  } else {
    await addVisit(visitData)
  }

  onClose()

}

  const handleVisitNameChange = (text: string) => {
  const lettersOnly = text.replace(/[^a-zA-Z\s]/g, ''); 

  const formatted = lettersOnly
    .toLowerCase()
    .replace(/\b\w/g, c => c.toUpperCase());

  setVisitName(formatted);
};

const handleVisitClassChange = (text: string) => {
  const lettersOnly = text.replace(/[^a-zA-Z\s]/g, ''); 

  const formatted = lettersOnly
    .toLowerCase()
    .replace(/\b\w/g, c => c.toUpperCase());

  setVisitClass(formatted);
};
const handleVisitChannelChange = (text: string) => {
  const lettersOnly = text.replace(/[^a-zA-Z\s]/g, ''); 

  const formatted = lettersOnly
    .toLowerCase()
    .replace(/\b\w/g, c => c.toUpperCase());

  setVisitChannel(formatted);
};


const handleVisitSubChannelChange = (text: string) => {
  const lettersOnly = text.replace(/[^a-zA-Z\s]/g, ''); 

  const formatted = lettersOnly
    .toLowerCase()
    .replace(/\b\w/g, c => c.toUpperCase());

  setVisitSubChannel(formatted);
};
const handleVisitStatusChange = (text: string) => {
  const lettersOnly = text.replace(/[^a-zA-Z\s]/g, ''); 

  const formatted = lettersOnly
    .toLowerCase()
    .replace(/\b\w/g, c => c.toUpperCase());

  setVisitStatus(formatted);
};

const onlyDigits = (text: string) => text.replace(/\D/g, '');

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.bottomSheet}>
          <Text style={styles.addBeatdayText}>Add Visit</Text>
          <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>

            <Text style={{paddingLeft: 18, marginTop:20, paddingTop: 10}}>Visit Name <Text style={{color:'red'}}>*</Text ></Text>

            <TextInput
              placeholder="Visit Name"
              placeholderTextColor="#000"
              editable={!visit}
              style={[visit ? styles.noEdit : styles.input]}
              value={visitName}
              onChangeText={handleVisitNameChange}
            />

            <Text style={{paddingLeft: 18, marginTop:20, paddingTop: 10}}>Beat <Text style={{color:'red'}}>*</Text ></Text>

            <View style={styles.field}>
              
              <Dropdown
                style={styles.dropdown}
                data={beatOptions}
                labelField="label"
                valueField="value"
                value={selectedBeat}
                onChange={item => setSelectedBeat(item.value)}
                placeholder="Select Beat"
                search
                searchPlaceholder="Search"
                autoScroll={false}
                maxHeight={280}
                dropdownPosition="bottom"
                placeholderStyle={styles.placeholderText}
                selectedTextStyle={styles.inputText}
                itemTextStyle={styles.itemText}
                inputSearchStyle={styles.searchInput}
                activeColor="#efefef"
                containerStyle={styles.dropdownContainer}
              />
            </View>


            <Text style={{paddingLeft: 18, marginTop:20, paddingTop: 10}}>Owner Number <Text style={{color:'red'}}>*</Text ></Text>
            <TextInput
              placeholder="Owner Number"
              placeholderTextColor="#000"
              //editable={!product}
              keyboardType="number-pad"
              style={styles.input}
              value={ownerNumber}
              onChangeText={(txt) => setOwnerNumber(onlyDigits(txt))}
              maxLength={5}
            />

            <Text style={{paddingLeft: 18, marginTop:20, paddingTop: 10}}>Visit Lat <Text style={{color:'red'}}>*</Text ></Text>
            <TextInput
              placeholder="Visit Lat"
              placeholderTextColor="#000"
              //editable={!product}
              keyboardType="number-pad"
              style={styles.input}
              value={visitLat}
              onChangeText={(txt) => setVisitLat(txt)}
            />

            <Text style={{paddingLeft: 18, marginTop:20, paddingTop: 10}}>Visit Long <Text style={{color:'red'}}>*</Text ></Text>
            <TextInput
              placeholder="Visit Long"
              placeholderTextColor="#000"
              //editable={!product}
              keyboardType="number-pad"
              style={styles.input}
              value={visitLong}
              onChangeText={(txt) => setVisitLong(txt)}
            />

            <Text style={{paddingLeft: 18, marginTop:20, paddingTop: 10}}>Visit Class <Text style={{color:'red'}}>*</Text ></Text>
            <TextInput
              placeholder="Visit Class"
              placeholderTextColor="#000"
              //editable={!product}
              style={styles.input}
              value={visitClass}
              onChangeText={handleVisitClassChange}
            />

            <Text style={{paddingLeft: 18, marginTop:20, paddingTop: 10}}>Visit Channel <Text style={{color:'red'}}>*</Text ></Text>
            <TextInput
              placeholder="Visit Channel"
              placeholderTextColor="#000"
              //editable={!product}
              style={styles.input}
              value={visitChannel}
              onChangeText={handleVisitChannelChange}
            />


            <Text style={{paddingLeft: 18, marginTop:20, paddingTop: 10}}>Visit Sub-Channel <Text style={{color:'red'}}>*</Text ></Text>
            <TextInput
              placeholder="Visit Sub-Channel"
              placeholderTextColor="#000"
              //editable={!product}
              style={styles.input}
              value={visitSubChannel}
              onChangeText={handleVisitSubChannelChange}
            />


            <Text style={{paddingLeft: 18, marginTop:20, paddingTop: 10}}>Visit Address <Text style={{color:'red'}}>*</Text ></Text>
            <TextInput
              placeholder="Visit Address"
              placeholderTextColor="#000"
              //editable={!product}
              style={styles.input}
              value={visitAddress}
              onChangeText={setVisitAddress}
            />

            <Text style={{paddingLeft: 18, marginTop:20, paddingTop: 10}}>Visit Status <Text style={{color:'red'}}>*</Text ></Text>
            <TextInput
              placeholder="Visit Status"
              placeholderTextColor="#000"
              //editable={!product}
              style={styles.input}
              value={visitStatus}
              onChangeText={handleVisitStatusChange}
            />
          </ScrollView>

          <TouchableOpacity
            style={styles.addBtn}
            //   onPress={product ? handleUpdate : handleAddProduct}
            onPress={visit? handleSaveVisit :handleAddVisit}
          >
            {/* <Text style={{ color: 'white', fontSize: 18 }}>Add Visit</Text> */}
            <Text style={{ color: 'white', fontSize: 18 }}>
    {visit ? "Update Visit" : "Add Visit"}
  </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
            <Text style={{ color: '#1a3c8f', fontSize: 18 }}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default AddVisitsModal;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },

  bottomSheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '80%',
  },
  addBeatdayText: {
    alignSelf: 'center',
    fontSize: 18,
    marginBottom: 10,
  },
  input: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '90%',
    height: 50,
    borderWidth: 0.5,
    alignSelf: 'center',
    marginTop: 11,
    paddingLeft: 20,
    borderRadius: 10,
  },
  addBtn: {
    width: '90%',
    marginTop: 20,
    height: 50,
    borderRadius: 8,
    backgroundColor: '#1a3c8f',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },

  cancelBtn: {
    width: '90%',
    marginTop: 20,
    height: 50,
    borderRadius: 8,
    borderColor: '#1a3c8f',
    borderWidth: 1,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  field: {
    // height: 52,
    // borderWidth: 0.8,
    // borderColor: '#e7e7e7',
    // borderRadius: 10,
    // backgroundColor: '#fff',
    // flexDirection: 'row',
    // alignItems: 'center',
    // justifyContent: 'space-between',
    // overflow: 'visible',

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '90%',
    height: 50,
    borderWidth: 0.5,
    alignSelf: 'center',
    marginTop: 11,
    paddingLeft: 20,
    borderRadius: 10,
  },
  dropdown: {
    flex: 1,
    paddingHorizontal: 12,
  },
  dropdownContainer: {
    borderRadius: 14,
    marginTop: -40,
    //width:'90%',
  },
  searchInput: {
    height: 48,
    borderWidth: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#cfcfcf',
    marginHorizontal: 10,
    fontSize: 14,
    color: '#666',
    backgroundColor: 'transparent',
  },
  itemText: {
    fontSize: 14,
    color: '#555',
  },
  placeholderText: {
    fontSize: 14,
    color: '#8c8c8c',
  },
  inputText: {
    fontSize: 14,
    color: '#222',
  },
  noEdit : {
     backgroundColor: '#d2d0d0',
     width: '90%',
    height: 50,
    borderWidth: 0.5,
    alignSelf: 'center',
    marginTop: 20,
    paddingLeft: 20,
    borderRadius: 10,
  }
});
