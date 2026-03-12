import React, { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

const AddProductModal = ({
  visible,
  onClose,
  product,
  onUpdate,
  pickImage,
  imageUri,
  setImageUri,
  productName,
  setProductName,
  category,
  setCategory,
  quantity,
  setQuantity,
  price,
  setPrice,
  handleAddProduct,
}) => {
  const handleUpdate = async () => {
    await onUpdate(product, {
      qty: Number(quantity),
    });

    onClose();
  };

  useEffect(() => {
    if (product) {
      setProductName(product.productName);
      setCategory(product.category);
      setQuantity(product.stockQty?.toString());
      setPrice(product.productPrice?.toString());
      setImageUri(product.productImage);
    }
  }, [product]);

  console.log('product in add product modal ======>>>>> ', product);

  const handleNameChange = (text: string) => {
  const lettersOnly = text.replace(/[^a-zA-Z\s]/g, ''); 

  const formatted = lettersOnly
    .toLowerCase()
    .replace(/\b\w/g, c => c.toUpperCase());

  setProductName(formatted);
};
  const handleCategoryChange = (text: string) => {
  const lettersOnly = text.replace(/[^a-zA-Z\s]/g, ''); 

  const formatted = lettersOnly
    .toLowerCase()
    .replace(/\b\w/g, c => c.toUpperCase());

  setCategory(formatted);
};

const onlyDigits = (text: string) => text.replace(/\D/g, '');

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.bottomSheet}>
          <Text style={styles.addProductText}>
            {' '}
            {product ? 'Update Quantity' : 'Add Product'}
          </Text>

          <TouchableOpacity
            style={styles.imageGrid}
            // onPress={pickImage}
            onPress={!product ? pickImage : null}
          >
            {imageUri ? (
              <Image source={{ uri: imageUri }} style={styles.imagePreview} />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Ionicons name="camera-outline" color="#000" size={24} />
                <Text style={{ color: '#555' }}>Upload Image <Text style={{color:'red'}}>*</Text ></Text>
              </View>
            )}
          </TouchableOpacity>


            <Text style={{paddingLeft: 18, marginTop:20, paddingTop: 10}}>Product Name <Text style={{color:'red'}}>*</Text ></Text>
          <TextInput
            placeholder="Product Name"
            placeholderTextColor="#000"
            editable={!product}
            style={[product ? styles.noEdit : styles.input]}
            value={productName}
            onChangeText={handleNameChange}
          />

            <Text style={{paddingLeft: 18, marginTop:20, paddingTop: 10}}>Product Category <Text style={{color:'red'}}>*</Text ></Text>
          <TextInput
            placeholder="Category"
            placeholderTextColor="#000"
            editable={!product}
          style={[product ? styles.noEdit : styles.input]}
            value={category}
            onChangeText={handleCategoryChange}
          />

            <Text style={{paddingLeft: 18, marginTop:20, paddingTop: 10}}>Product Quantity <Text style={{color:'red'}}>*</Text ></Text>
          <TextInput
            placeholder="Quantity"
            placeholderTextColor="#000"
            style={styles.input}
            value={quantity}
            keyboardType="numeric"
           onChangeText={(txt) => setQuantity(onlyDigits(txt))}
            maxLength={5}
          />

          <Text style={{paddingLeft: 18, marginTop:20, paddingTop: 10}}>Product Price <Text style={{color:'red'}}>*</Text ></Text>

          <TextInput
            placeholder="Set Price"
            placeholderTextColor="#000"
            editable={!product}
           style={[product ? styles.noEdit : styles.input]}
            value={price}
            keyboardType="numeric"
            onChangeText={(txt) => setPrice(onlyDigits(txt))}
            maxLength={5}
          />

          {/* <TouchableOpacity style={styles.addBtn} 
          onPress={handleAddProduct}
          >
            <Text style={{ color: "white", fontSize: 18 }}>Add Product</Text>
          </TouchableOpacity> */}

          <TouchableOpacity
            style={styles.addBtn}
            onPress={product ? handleUpdate : handleAddProduct}
          >
            <Text style={{ color: 'white', fontSize: 18 }}>
              {product ? 'Update Quantity' : 'Add Product'}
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

export default AddProductModal;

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

  addProductText: {
    alignSelf: 'center',
    fontSize: 18,
    marginBottom: 10,
  },

  input: {
    width: '90%',
    height: 50,
    borderWidth: 0.5,
    alignSelf: 'center',
    marginTop: 11,
    paddingLeft: 20,
    borderRadius: 10,
  },

  imageGrid: {
    width: '90%',
    height: 120,
    borderWidth: 1,
    borderColor: '#ccc',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    borderRadius: 10,
  },

  imagePlaceholder: {
    alignItems: 'center',
  },

  imagePreview: {
    width: '100%',
    height: '100%',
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
  noEdit: {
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
