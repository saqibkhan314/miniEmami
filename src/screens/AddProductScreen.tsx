
// import {
//   Modal,
//   SafeAreaView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
//   Image,
// } from 'react-native';
// import React, { useState } from 'react';

// import { addProduct } from '../services/ProductServices';
// import { launchImageLibrary } from 'react-native-image-picker';

// import Ionicons from 'react-native-vector-icons/Ionicons';

// const AddProductScreen = () => {
//   const [showCard, setShowCard] = useState(false);
//   const [productName, setProductName] = useState('');
//   const [quantity, setQuantity] = useState('');
//   const [price, setPrice] = useState('');
//   const [category, setCategory] = useState('');
//   const [imageUri, setImageUri] = useState<string | null>(null);

//   const handleAddProduct = async () => {
//     try {
//       await addProduct({
//         name: productName,
//         price: Number(price),
//         qty: Number(quantity),
//         category: category,
//         image: imageUri,
//       });
//       setShowCard(false);
//       setProductName('');
//       setCategory('');
//     } catch (err) {
//       console.log('Error adding product:', err);
//     }
//   };

//   const pickImage = () => {
//     launchImageLibrary(
//       {
//         mediaType: 'photo',
//         quality: 1,
//       },
//       response => {
//         if (response.didCancel) {
//           console.log('User cancelled image picker');
//         } else if (response.assets && response.assets.length > 0) {
//           setImageUri(response.assets[0].uri);
//         }
//       },
//     );
//   };

//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
//       <Modal visible={showCard} transparent animationType="slide">
//         <View style={styles.modalOverlay}>
//           <View style={styles.bottomSheet}>
//             <Text style={styles.addProductText}>Add Product</Text>

//             <TouchableOpacity style={styles.imageGrid} onPress={pickImage}>
//               {imageUri ? (
//                 <Image source={{ uri: imageUri }} style={styles.imagePreview} />
//               ) : (
//                 <View style={styles.imagePlaceholder}>
//                   <Ionicons name="camera-outline" color="#000" size={24} />
//                   <Text style={{ color: '#555' }}>Upload Image</Text>
//                 </View>
//               )}
//             </TouchableOpacity>

//             <TextInput
//               placeholder="Product Name"
//               placeholderTextColor="#000"
//               style={styles.input}
//               value={productName}
//               onChangeText={txt => setProductName(txt)}
//             />

//             <TextInput
//               placeholder="Category"
//               placeholderTextColor="#000"
//               style={styles.input}
//               value={category}
//               onChangeText={txt => setCategory(txt)}
//             />

//             <TextInput
//               placeholder="Quantity"
//               placeholderTextColor="#000"
//               style={styles.input}
//               value={quantity}
//               keyboardType="numeric"
//               onChangeText={text => setQuantity(text)}
//             />
//             <TextInput
//               placeholder="Set Price"
//               placeholderTextColor="#000"
//               style={styles.input}
//               value={price}
//               keyboardType="numeric"
//               onChangeText={text => setPrice(text)}
//             />

//             <TouchableOpacity style={styles.addBtn} onPress={handleAddProduct}>
//               <Text style={{ color: 'white', fontSize: 18 }}>Add Product</Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={styles.cancelBtn}
//               onPress={() => setShowCard(false)}
//             >
//               <Text style={{ color: '#1a3c8f', fontSize: 18 }}>Cancel</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </Modal>
//       <TouchableOpacity
//         style={styles.addNewProductBtn}
//         onPress={() => setShowCard(true)}
//       >
//         <Text style={{ color: 'white', fontSize: 18 }}>Add New Product</Text>
//       </TouchableOpacity>
//     </SafeAreaView>
//   );
// };

// export default AddProductScreen;

// const styles = StyleSheet.create({
//   container: {
//     width: '90%',
//     paddingBottom: 20,
//     backgroundColor: 'white',
//     shadowColor: 'rgba(0,0,0,.5)',
//     alignSelf: 'center',
//     padding: 10,
//     marginTop: 20,
//     borderRadius: 8,
//     shadowOpacity: 0.5,
//     elevation: 5,
//   },

//   addProductText: {
//     alignSelf: 'center',
//     marginTop: 10,
//     fontSize: 18,
//   },

//   input: {
//     width: '90%',
//     height: 50,
//     borderWidth: 0.5,
//     alignSelf: 'center',
//     marginTop: 20,
//     paddingLeft: 20,
//   },

//   addBtn: {
//     width: '90%',
//     marginTop: 20,
//     height: 50,
//     borderRadius: 8,
//     backgroundColor: '#1a3c8f',

//     alignSelf: 'center',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   cancelBtn: {
//     width: '90%',
//     marginTop: 20,
//     height: 50,
//     borderRadius: 8,
//     borderColor: '#1a3c8f',
//     borderWidth: 1,
//     alignSelf: 'center',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   addNewProductBtn: {
//     width: '90%',
//     bottom: 30,
//     height: 60,
//     backgroundColor: '#1a3c8f',
//     position: 'absolute',
//     alignSelf: 'center',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalBackground: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.4)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   modalOverlay: {
//     flex: 1,
//     backgroundColor: 'rgba(0,0,0,0.4)',
//     justifyContent: 'flex-end',
//   },

//   bottomSheet: {
//     width: '100%',
//     backgroundColor: '#fff',
//     borderTopLeftRadius: 20,
//     borderTopRightRadius: 20,
//     padding: 20,
//     paddingBottom: 30,
//   },
//   uploadBtn: {
//     width: '90%',
//     height: 50,
//     backgroundColor: '#1a3c8f',
//     alignSelf: 'center',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderRadius: 8,
//     marginTop: 20,
//   },

//   imageGrid: {
//     width: '90%',
//     height: 140,
//     borderWidth: 2,
//     borderColor: '#1a3c8f',
//     borderRadius: 12,
//     alignSelf: 'center',
//     marginTop: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//     overflow: 'hidden',
//   },

//   imagePlaceholder: {
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   imagePreview: {
//     width: '100%',
//     height: '100%',
//     resizeMode: 'cover',
//   },
// });




















import {
  Modal,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
  FlatList,
  Alert,
} from 'react-native';
import React, { useEffect, useState } from 'react';

import { addProduct, deleteProduct, fetchAllProducts, observeProducts, updateProduct } from '../services/ProductServices';
import { launchImageLibrary } from 'react-native-image-picker';

import Ionicons from 'react-native-vector-icons/Ionicons';
import AddProductModal from '../components/ProductScreenComponent/AddProductModal.tsx';
import ProductCard from '../components/ProductScreenComponent/ProductCard.tsx';
import {Header} from '../components/Header.tsx'

const AddProductScreen = () => {
  const [showCard, setShowCard] = useState(false);
  const [productName, setProductName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const[allProducts, setAllProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);


  useEffect(() => {

  const subscription = observeProducts().subscribe(products => {
    setAllProducts(products);
  });

  return () => subscription.unsubscribe();

},[]);

  const loadAllProducts = async () =>{
    const data  =  await fetchAllProducts();

    console.log('data =====>>>>> ',data);
    
    setAllProducts(data)
  }

  const handleAddProduct = async () => {
    console.log('imageUri ====>>>>> ', imageUri);
    console.log('productName ====>>> ', productName);
    console.log('price ====>>>>> ', price);
    console.log('quantity ====>>>>> ', quantity);
    console.log('category ====>>>>> ', category);


    
    
    
    if(imageUri === null || !productName || !price || !quantity || !category) {
      alert('Please fill all the fields')
      return;
    }
    try {
      await addProduct({
        name: productName,
        price: Number(price),
        qty: Number(quantity),
        category: category,
        image: imageUri,
      });
      setShowCard(false);
      // setProductName('');
      // setCategory('');
      // setImageUri(null);
      // setPrice('');
      // setQuantity('');
    } catch (err) {
      console.log('Error adding product:', err);
    }
  };

  const handleDeleteProduct = async (product) => {
    await deleteProduct(product);
    loadAllProducts()
  } 

  const handleUpdateProduct = async (product, updatedData) => {

  await updateProduct(product, updatedData);

  loadAllProducts();

}

  const pickImage = () => {
    launchImageLibrary(
      {
        mediaType: 'photo',
        quality: 1,
      },
      response => {
        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.assets && response.assets.length > 0) {
          setImageUri(response.assets[0].uri);
        }
      },
    );
  };

  useEffect(() => {
    loadAllProducts()
  },[])

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <Header title= 'Add Products'/>
      <AddProductModal
  visible={showCard}
  onClose={() => {
    setShowCard(false)
     setSelectedProduct(null)
  }}
 product={selectedProduct}
 onUpdate={handleUpdateProduct}
  pickImage={pickImage}
  imageUri={imageUri}
  setImageUri={setImageUri}
  productName={productName}
  setProductName={setProductName}
  category={category}
  setCategory={setCategory}
  quantity={quantity}
  setQuantity={setQuantity}
  price={price}
  setPrice={setPrice}
  handleAddProduct={handleAddProduct}
/>

    <FlatList
  data={allProducts}
  keyExtractor={(item) => item.id}
  numColumns={2}
  columnWrapperStyle={{justifyContent:'space-between'}}
  renderItem={({item}) => (
    <ProductCard 
    product={item} 
    onDelete={handleDeleteProduct} 
    onPress={(product) => {
        setSelectedProduct(product)
        setShowCard(true)
      }}
    />
  )}
  contentContainerStyle={{padding:10}}
/>

      <TouchableOpacity
        style={styles.addNewProductBtn}
        onPress={() => {
          setShowCard(true)
          setProductName('');
      setCategory('');
      setImageUri(null);
      setPrice('');
      setQuantity('');
        }}
      >
        <Text style={{ color: 'white', fontSize: 18 }}>Add New Product</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default AddProductScreen;

const styles = StyleSheet.create({
  container: {
    width: '90%',
    paddingBottom: 20,
    backgroundColor: 'white',
    shadowColor: 'rgba(0,0,0,.5)',
    alignSelf: 'center',
    padding: 10,
    marginTop: 20,
    borderRadius: 8,
    shadowOpacity: 0.5,
    elevation: 5,
  },

  addProductText: {
    alignSelf: 'center',
    marginTop: 10,
    fontSize: 18,
  },

  input: {
    width: '90%',
    height: 50,
    borderWidth: 0.5,
    alignSelf: 'center',
    marginTop: 20,
    paddingLeft: 20,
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
  addNewProductBtn: {
    width: '90%',
    bottom: 30,
    height: 60,
    backgroundColor: '#1a3c8f',
    position: 'absolute',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius:20
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },

  bottomSheet: {
    width: '100%',
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    paddingBottom: 30,
  },
  uploadBtn: {
    width: '90%',
    height: 50,
    backgroundColor: '#1a3c8f',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 20,
  },

  imageGrid: {
    width: '90%',
    height: 140,
    borderWidth: 2,
    borderColor: '#1a3c8f',
    borderRadius: 12,
    alignSelf: 'center',
    marginTop: 20,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },

  imagePlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  imagePreview: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
});
