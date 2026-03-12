import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AddProductModal from './AddProductModal';

const ProductCard = ({ product, onDelete , onPress }) => {
  const [showModal, setShowModal] = useState(false);
  return (
    <View style={styles.card}>
      {/* <TouchableOpacity onPress={() => setShowModal(true)}> */}
      <TouchableOpacity onPress={() => onPress(product)}>
      
        {/* <AddProductModal visible={showModal} onClose={() => setShowModal(false)}
        product={product}
       // onUpdate={onUpdate}
        /> */}

        <TouchableOpacity
          style={styles.deleteIcon}
          onPress={() => onDelete(product)}
        >
          <Ionicons name="close-circle" size={22} color="grey" />
        </TouchableOpacity>
        {/* <TouchableOpacity onPress={() => onPress(product)}> */}
        <View style={styles.topRow}>
          <Image source={{ uri: product.productImage }} style={styles.image} />

          <View style={{ flex: 1 }}>
            <Text style={styles.productName}>{product.productName} 100 g</Text>

            <Text style={styles.price}>₹{product.productPrice}</Text>

            <Text style={styles.stock}>Stock {product.stockQty}</Text>
          </View>
        </View>

        <View style={styles.unitRow}></View>
      </TouchableOpacity>
    </View>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#1a3c8f',
  },

  topRow: {
    flexDirection: 'row',
    marginBottom: 6,
  },

  image: {
    width: 40,
    height: 40,
    marginRight: 8,
  },

  productName: {
    fontSize: 14,
    fontWeight: '600',
  },

  price: {
    color: '#1a3c8f',
    fontWeight: '600',
  },

  stock: {
    fontSize: 12,
    color: 'green',
  },

  unitRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 6,
  },

  unitText: {
    fontSize: 11,
  },

  weight: {
    fontWeight: '600',
  },

  ptrBox: {
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 8,
    borderRadius: 6,
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },

  caseBtn: {
    borderWidth: 1,
    borderColor: '#1a3c8f',
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 6,
  },

  caseText: {
    color: '#1a3c8f',
  },

  unitBtn: {
    backgroundColor: '#1a3c8f',
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 6,
  },

  unitBtnText: {
    color: '#fff',
  },

  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },

  qtyBtn: {
    backgroundColor: '#1a3c8f',
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  qtyBox: {
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    width: 40,
    alignItems: 'center',
    padding: 4,
  },

  caseInfo: {
    fontSize: 10,
    marginTop: 6,
    textAlign: 'center',
  },
  deleteIcon: {
    position: 'absolute',
    top: -8,
    right: -5,
    zIndex: 10,
  },
});
