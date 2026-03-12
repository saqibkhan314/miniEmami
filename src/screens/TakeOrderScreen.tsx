import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { fetchAllProducts } from '../services/ProductServices.ts';
import ProductCardTakeOrder from '../components/ProductCardTakeOrder.tsx';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const TakeOrderScreen = ({ route }) => {
  const { visit } = route.params;
  console.log('visit in take order =======>>>>>> ', visit);
  console.log('visit id in take order =======>>>>>> ', visit.id);

  const visitId = visit.id;

  const navigation = useNavigation();
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({});

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);

  const handleQtyChange = (productId, qty) => {
    setCart(prev => ({
      ...prev,
      [productId]: qty,
    }));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const data = await fetchAllProducts();

    const mappedProducts = data.map(p => ({
      id: p.id,
      name: p.productName,
      image: p.productImage,
      price: p.productPrice,
      stock: p.stockQty,
      category: p.category,
    }));

    setProducts(mappedProducts);
  };

  const totalPrice = products.reduce((sum, p) => {
    const qty = cart[p.id] || 0;
    return sum + qty * p.price;
  }, 0);

  console.log('cart in take order =====>>>>>> ', cart);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Take Order</Text>
        <TouchableOpacity>
          <Icon name="shopping-cart" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
      <View style={styles.belowHeader}>
        <View style={styles.search}>
          <TextInput
            placeholder="Search"
            placeholderTextColor="#555"
            style={styles.input}
          />
        </View>

        <FlatList
          data={products}
          numColumns={2}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <ProductCardTakeOrder
              product={item}
              onQtyChange={handleQtyChange}
            />
          )}
          showsVerticalScrollIndicator={false}
        />

        {totalItems > 0 && (
          <>

           
          <View style={styles.bottomContainer}>
            
            <TouchableOpacity
              style={styles.cartBtn}
              onPress={() =>
                navigation.navigate('AddToCart', { products, cart, visitId })
              }
            >
              <Text style={styles.cartBtnText}>Add To Cart</Text>
            </TouchableOpacity>
            <View style={styles.summaryBar}>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Total Qty</Text>
                <Text style={styles.summaryValue}>{totalItems}</Text>
              </View>

              <View style={styles.summaryItem}>
                <Text style={styles.summaryLabel}>Total Price</Text>
                <Text style={styles.summaryValue}>
                  ₹{totalPrice.toFixed(2)}
                </Text>
              </View>
            </View>
            
           

            
          </View>
          </>
        )}
      </View>
    </View>
  );
};

export default TakeOrderScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e40af'
    // paddingBottom: -50,
  },

  belowHeader: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    // paddingTop: 14,
  },

  search: {
    height: 40,
    margin: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 30,
    justifyContent: 'center',
    paddingHorizontal: 15,
  },

  input: {
    fontSize: 14,
  },

  bottomContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    //  padding:10,
    backgroundColor: '#ffffff',
  },

  cartBtn: {
    //   position:'absolute',
    bottom: 20,
    left: 250,
    // right:30,
    height: 45,
    backgroundColor: '#1e40af',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',

    width: 130,
  },

  cartBtnText: {
    color: '#fff',
    fontWeight: '600',
  },

  summaryBar: {
    height: 60,
    backgroundColor: '#1e40af',
    // borderRadius:12,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
  },

  summaryItem: {
    alignItems: 'center',
  },

  summaryLabel: {
    color: '#cbd5ff',
    fontSize: 12,
  },

  summaryValue: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#1e40af',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    paddingRight: 200,
  },
});
