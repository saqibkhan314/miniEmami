import { useNavigation } from '@react-navigation/native';
import React, { useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { createOrder, getAllOrders } from '../services/OrderService';
import { createOrderItems } from '../services/OrderItemService';

const AddToCartScreen = ({ route }) => {
  const navigation = useNavigation();
  //   const { products, cart } = route.params;

  const { products, cart: initialCart, visitId } = route.params;

  console.log('visitId in add to cart screen ======>>>>> ', visitId);

  const [cart, setCart] = React.useState(initialCart);

  // keep only products added to cart
  const cartProducts = products.filter(p => cart[p.id] > 0);

  const totalPrice = cartProducts.reduce((sum, p) => {
    return sum + cart[p.id] * p.price;
  }, 0);

  const totalQty = cartProducts.reduce((sum, p) => {
    return sum + cart[p.id];
  }, 0);

  useEffect(() => {
    if (totalQty === 0) {
      navigation.goBack();
    }
  }, [totalQty]);

  const increaseQty = id => {
    setCart(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  // const decreaseQty = (id) => {
  //   setCart(prev => ({
  //     ...prev,
  //     [id]: prev[id] > 1 ? prev[id] - 1 : 0
  //   }));
  // };

  const decreaseQty = id => {
    setCart(prev => {
      if (prev[id] <= 1) {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      }

      return {
        ...prev,
        [id]: prev[id] - 1,
      };
    });
  };

  const removeItem = id => {
    setCart(prev => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

  const handlePlaceOrder = async () => {
    try {
      console.log('visitId in place order funct ====>>>>> ', visitId);
      console.log('totalPrice in place order funct ====>>>>> ', totalPrice);

      const order = await createOrder(visitId, totalPrice);

      await createOrderItems(order.id, cart);

      console.log('o');

      Alert.alert('Success', 'Order placed successfully');

      navigation.goBack();
    } catch (error) {
      console.log('Order creation failed', error);
    }
  };

  const orders =  getAllOrders(visitId);
const isOrderCompleted = orders.length ;

console.log('isOrderCompleted ====>>>> ', isOrderCompleted);







  const renderItem = ({ item }) => {
    const qty = cart[item.id];

    return (
      <View style={styles.card}>
        <View style={styles.row}>
          <Image source={{ uri: item.image }} style={styles.image} />

          <View style={{ flex: 1}}>
            <Text style={styles.name}>{item.name}</Text>

            <Text style={styles.small}>PTR: ₹{item.price}</Text>
            <Text style={styles.small}>Stock: ₹{item.stock}</Text>

            <View style={styles.qtyRow}>
              <TouchableOpacity
                style={styles.circle}
                onPress={() => decreaseQty(item.id)}
              >
                <Icon name="remove" size={18} color="#fff" />
              </TouchableOpacity>

              <Text style={styles.qty}>{qty}</Text>

              <TouchableOpacity
                style={styles.circle}
                onPress={() => increaseQty(item.id)}
              >
                <Icon name="add" size={18} color="#fff" />
              </TouchableOpacity>
            </View>

            <Text style={styles.net}>
              Net: ₹{(qty * item.price).toFixed(2)}
            </Text>
          </View>

          {/* <TouchableOpacity >
            <Icon name="delete" size={22} color="red"  style={{marginBottom: 80}}/>
          </TouchableOpacity> */}

          <TouchableOpacity onPress={() => removeItem(item.id)}>
            <Icon
              name="delete"
              size={22}
              color="red"
              style={{ marginBottom: 80 }}
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
     
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation?.goBack()}>
            <Icon
              name="arrow-back"
              size={24}
              color="#fff"
              style={{ paddingLeft: 12 }}
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Cart</Text>
          {/* <TouchableOpacity>
                      <Icon name="shopping-cart" size={24} color="#fff" />
                    </TouchableOpacity> */}
       
      </View>

      <View style={styles.belowHeader}>
            <FlatList
        data={cartProducts}
        keyExtractor={item => item.id}
        renderItem={renderItem}
      />

      {totalQty > 0 ? (
        <>
          <TouchableOpacity style={styles.orderBtn} onPress={handlePlaceOrder}>
            <Text style={{ color: '#fff', textAlign: 'center' }}>
              Place Order
            </Text>
          </TouchableOpacity>

          <View style={styles.bottomBar}>
            <View>
              <Text style={styles.bottomText}>Total Qty</Text>
              <Text style={styles.bottomValue}>{totalQty}</Text>
            </View>

            <View>
              <Text style={styles.bottomText}>Total Price</Text>
              <Text style={styles.bottomValue}>₹{totalPrice.toFixed(2)}</Text>
            </View>
          </View>
        </>
      ) : null}
      </View>
      
    </View>
  );
};

export default AddToCartScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  belowHeader: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },

  card: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 12,
    borderRadius: 10,
    elevation: 2,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  image: {
    width: 50,
    height: 50,
    marginRight: 10,
  },

  name: {
    fontWeight: '600',
    fontSize: 14,
    top: 20
  },

  small: {
    fontSize: 12,
    color: '#555',
    top: 20
  },

  net: {
    fontWeight: '700',
    marginTop: 4,
  },

  bottomBar: {
    height: 70,
    backgroundColor: '#1e40af',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },

  bottomText: {
    color: '#cbd5ff',
    fontSize: 12,
  },

  bottomValue: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },

  orderBtn: {
    backgroundColor: '#0f2e87',
    // paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    left: 260,
    bottom: 10,
    width: 120,
  },
  headerView: {
    height: 50,
    width: 400,
    backgroundColor: '#1e40af',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    paddingRight: 310,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#1e40af',
  },

  qtyRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 8,
    // alignSelf: ''
    // backgroundColor: '#e6eaf8',
    // height:35,
    // borderRadius: 50
  },

  circle: {
    backgroundColor: '#1e40af',
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
  },

  qty: {
    fontSize: 16,
  },
});
