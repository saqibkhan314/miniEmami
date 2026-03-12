import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import DatePicker, { getFormatedDate } from 'react-native-modern-datepicker';
import Icon from 'react-native-vector-icons/MaterialIcons';

const formatToDisplay = (value: string) => {
  const [y, m, d] = value.split('/');
  return `${d}/${m}/${y}`;
};

const BeatDayModal = ({ visible, beatdayName, setBeatdayName, selectedDate, setSelectedDate, onAddBeat, onClose }) => {
    // const today = getFormatedDate(new Date(), 'DD/MM/YYYY');
     
      const [openCalendar, setOpenCalendar] = useState(false);
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.bottomSheet}>
          <Text style={styles.addBeatdayText}>Add Beatday</Text>

          <Text style={{paddingLeft: 18, marginTop:20, paddingTop: 10}}>Visit Status <Text style={{color:'red'}}>*</Text ></Text>
          <TextInput
            placeholder="Beat Day Name"
            placeholderTextColor="#000"
            //editable={!product}
            style={styles.input}
            value={beatdayName}
            onChangeText={setBeatdayName}
          />

          <TouchableOpacity
          style={styles.input}
          onPress={() => setOpenCalendar(true)}
        >
          <Text style={styles.dateText}>
            {selectedDate ? formatToDisplay(selectedDate) : 'Select Date'}  
          </Text>
          <Icon name="calendar-today" size={22} color="#555" style={styles.icon} />
          
        </TouchableOpacity>

 
          <Text style={{paddingLeft: 18, marginTop:20, paddingTop: 10}}>Date <Text style={{color:'red'}}>*</Text ></Text>
         <Modal
          visible={openCalendar}
          transparent
          animationType="fade"
          onRequestClose={() => setOpenCalendar(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.calendarBox}>
              <DatePicker
                mode="calendar"
                isGregorian={true}
               // minimumDate={today}
                selected={selectedDate}
                // onSelectedChange={(date: string) => setSelectedDate(date)}
                onSelectedChange={(date: string) => {
  setSelectedDate(date);
  setOpenCalendar(false);
}}
                onDateChange={(date: string) => setSelectedDate(date)}
                options={{
                  backgroundColor: '#fff',
                  textHeaderColor: '#1a3c8f',
                  textDefaultColor: '#000',
                  selectedTextColor: '#fff',
                  mainColor: '#1a3c8f',
                  textSecondaryColor: '#aaa',
                  borderColor: '#eee',
                }}
              />

              <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => setOpenCalendar(false)}
              >
                <Text style={styles.closeText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

          <TouchableOpacity
            style={styles.addBtn}
            //   onPress={product ? handleUpdate : handleAddProduct}
             onPress={onAddBeat}
          >
            <Text style={{ color: 'white', fontSize: 18 }}>Add Beat</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelBtn} onPress={onClose}>
            <Text style={{ color: '#1a3c8f', fontSize: 18 }}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default BeatDayModal;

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
  },
  addBeatdayText: {
    alignSelf: 'center',
    fontSize: 18,
    marginBottom: 10,
  },
  input: {
    flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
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
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  calendarBox: {
    marginHorizontal: 20,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#fff',
    elevation: 6,
  },
  closeBtn: {
    backgroundColor: '#1a3c8f',
    padding: 16,
    alignItems: 'center',
    paddingHorizontal: 10,
    marginHorizontal:10,
    marginBottom: 10,
    borderRadius: 10
  },
  closeText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },
  inputBox: {
    height: 55,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 14,
    paddingHorizontal: 15,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
  },
  dateText: {
    fontSize: 16,
    color: '#000',
    paddingTop: 2
  },
  icon : {
    paddingRight:10
  }
});
