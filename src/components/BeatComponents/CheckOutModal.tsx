// import React from 'react';
// import {
//   Modal,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import Icon from 'react-native-vector-icons/MaterialIcons';

// const CheckOutModal = ({
//   visible,
//   fullDate,
//   address,
//   onClose,
//   onConfirm,
// }: any) => {
//   return (
//     <Modal visible={visible} transparent={true} animationType="slide">
//       <View style={styles.modalOverlay}>
//         <View style={styles.modalContainer}>
//           <View style={styles.modalHeader}>
//             <View>
//               <Text style={styles.modalTitle}>Check-Out</Text>
//               <Text style={styles.modalSub}>
//                 System will capture your geo-location.
//               </Text>
//             </View>

//             <TouchableOpacity onPress={onClose}>
//               <Icon name="close" size={24} color="#777" />
//             </TouchableOpacity>
//           </View>

//           <View style={styles.modalDivider} />

//           <View style={styles.row}>
//             <Icon name="calendar-today" size={20} color="#4a6fa5" />
//             <View style={{ marginLeft: 10 }}>
//               <Text style={styles.rowLabel}>Date</Text>
//               <Text style={styles.rowValue}>{fullDate}</Text>
//             </View>
//           </View>

//           <View style={styles.row}>
//             <Icon name="location-on" size={20} color="red" />
//             <View style={{ marginLeft: 10, flex: 1 }}>
//               <Text style={styles.rowLabel}>Current Location</Text>
//               <Text style={styles.rowValue}>{address}</Text>
//             </View>
//           </View>

//           <TouchableOpacity style={styles.modalCheckBtn} onPress={onConfirm}>
//             <Text style={styles.modalCheckText}>Check Out</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </Modal>
//   );
// };

// export default CheckOutModal;

// const styles = StyleSheet.create({
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.4)',
//     justifyContent: 'flex-end',
//   },
//   modalContainer: {
//     backgroundColor: '#fff',
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     padding: 18,
//   },
//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   modalTitle: {
//     fontSize: 20,
//     fontWeight: '700',
//     color: '#1a3c8f',
//   },
//   modalSub: {
//     fontSize: 12,
//     color: '#777',
//   },
//   modalDivider: {
//     height: 1,
//     backgroundColor: '#e5e5e5',
//     marginVertical: 12,
//   },
//   row: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     marginBottom: 16,
//   },
//   rowLabel: {
//     fontSize: 12,
//     color: '#888',
//   },
//   rowValue: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: '#222',
//   },
//   modalCheckBtn: {
//     backgroundColor: '#1a3c8f',
//     marginTop: 20,
//     paddingVertical: 14,
//     borderRadius: 10,
//     alignItems: 'center',
//   },
//   modalCheckText: {
//     color: '#fff',
//     fontWeight: '700',
//     fontSize: 16,
//   },
// });


















import React from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const CheckOutModal = ({
  visible,
  fullDate,
  address,
  onClose,
  onConfirm,
}: any) => {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <View>
              <Text style={styles.modalTitle}>Check-Out</Text>
              <Text style={styles.modalSub}>
                System will capture your geo-location.
              </Text>
            </View>

            <TouchableOpacity onPress={onClose}>
              <Icon name="close" size={24} color="#777" />
            </TouchableOpacity>
          </View>

          <View style={styles.modalDivider} />

          <View style={styles.row}>
            <Icon name="calendar-today" size={20} color="#4a6fa5" />
            <View style={{ marginLeft: 10 }}>
              <Text style={styles.rowLabel}>Date</Text>
              <Text style={styles.rowValue}>{fullDate}</Text>
            </View>
          </View>

          <View style={styles.row}>
            <Icon name="location-on" size={20} color="red" />
            <View style={{ marginLeft: 10, flex: 1 }}>
              <Text style={styles.rowLabel}>Current Location</Text>
              <Text style={styles.rowValue}>{address}</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.modalCheckBtn} onPress={onConfirm}>
            <Text style={styles.modalCheckText}>Check Out</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default CheckOutModal;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 18,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a3c8f',
  },
  modalSub: {
    fontSize: 12,
    color: '#777',
  },
  modalDivider: {
    height: 1,
    backgroundColor: '#e5e5e5',
    marginVertical: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  rowLabel: {
    fontSize: 12,
    color: '#888',
  },
  rowValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#222',
  },
  modalCheckBtn: {
    backgroundColor: '#1a3c8f',
    marginTop: 20,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  modalCheckText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
