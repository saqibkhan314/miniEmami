import React, { useState } from 'react';
import {
  Image,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { launchCamera } from 'react-native-image-picker';

const CheckInModal = ({
  visible,
  fullDate,
  address,
  onClose,
  onConfirm,
}: any) => {
  const [imageUri, setImageUri] = useState(null);

  const openCamera = () => {
    const options = {
      mediaType: 'photo',
      quality: 0.7,
      saveToPhotos: true,
    };

    launchCamera(options, response => {
      if (response.didCancel) {
        return;
      }

      if (response.errorCode) {
        console.log('Camera error: ', response.errorMessage);
        return;
      }

      const uri = response.assets?.[0]?.uri ?? null;
      setImageUri(uri);
    });
  };

  const handleClose = () => {
    setImageUri(null);
    onClose?.();
  };

  const handleConfirm = () => {
    onConfirm?.(imageUri);
    setImageUri(null);
  };

  return (
    <Modal visible={visible} transparent={true} animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <View>
              <Text style={styles.modalTitle}>Check-In</Text>
              <Text style={styles.modalSub}>
                System will capture your geo-location.
              </Text>
            </View>

            <TouchableOpacity onPress={handleClose}>
              <Icon name="close" size={24} color="#777" />
            </TouchableOpacity>
          </View>

          <View style={styles.modalDivider} />

          <View style={styles.row}>
            <Icon name="calendar-today" size={20} color="#4a6fa5" />
            <View style={styles.rowContent}>
              <Text style={styles.rowLabel}>Date</Text>
              <Text style={styles.rowValue}>{fullDate}</Text>
            </View>
          </View>

          <View style={styles.row}>
            <Icon name="location-on" size={20} color="red" />
            <View style={[styles.rowContent, styles.locationContent]}>
              <Text style={styles.rowLabel}>Current Location</Text>
              <Text style={styles.rowValue}>{address}</Text>
            </View>
          </View>

          <Text style={styles.uploadLabel}>Upload Image</Text>

          <TouchableOpacity style={styles.cameraBtn} onPress={openCamera}>
            <Icon name="photo-camera" size={22} color="#fff" />
          </TouchableOpacity>

         
            {imageUri ? (
               <View style={styles.imageBox}>
              <Image source={{ uri: imageUri }} style={styles.previewImage} />
               </View>
            ) : null}
         

          <TouchableOpacity style={styles.modalCheckBtn} onPress={handleConfirm}>
            <Text style={styles.modalCheckText}>Check In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default CheckInModal;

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
  rowContent: {
    marginLeft: 10,
  },
  locationContent: {
    flex: 1,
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
  uploadLabel: {
    fontSize: 14,
    fontWeight: '600',
   // marginBottom: 8,
   top: 18,
   paddingLeft: 10
  },
  imageBox: {
    height: 200,
    borderWidth: 2,
    borderColor: '#1a73e8',
    borderRadius: 10,
    justifyContent: 'center',
  },
  cameraBtn: {
    left: 300,
    top: -15,
    backgroundColor: '#1a73e8',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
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
  previewImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
});
