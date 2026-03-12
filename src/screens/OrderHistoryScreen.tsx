
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  FlatList,
  Modal,
  Image,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { getAllOrders } from '../services/OrderService.ts';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import { getOrderItemsByOrderId } from '../services/OrderItemService.ts';
import { getProductsByIds } from '../services/ProductServices.ts';

const OrderHistoryScreen = ({ route }) => {
  const { visitId } = route.params;
  const navigation = useNavigation();
  const [orders, setOrders] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [orderItems, setOrderItems] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  console.log('visitId in OrderHistoryScreen =====>>>>> ', visitId);

  
  const getTotalQty = async (orderId) => {
  const items = await getOrderItemsByOrderId(orderId);
  return items.reduce((sum, item) => sum + Number(item.Product_Qty || 0), 0);
};


  const openOrderDetails = async (orderId, order) => {
    const items = await getOrderItemsByOrderId(orderId);

    const productIds = items.map(i => i.Product_Id);

    const products = await getProductsByIds(productIds);

    // merge product + orderItem
    const merged = items.map(item => {
      const product = products.find(p => p.id === item.Product_Id);

      console.log('product in open order details =====>>>>> ', product);

      return {
        ...item,
        name: product?.Product_Name,
        image: product?.Product_Image,
        ptr: product?.Product_Price,
      };
    });

    console.log('merged items =====>', merged);

    setSelectedOrder(order);
    setOrderItems(merged);
    setShowModal(true);
  };
  useEffect(() => {
    loadOrders();
  }, []);

  // const loadOrders = async () => {
  //   const data = await getAllOrders(visitId);
  //   console.log('data in OrderHistoryScreen =====>>>> ', data);
  //   setOrders(data);
  // };


  const loadOrders = async () => {
  const data = await getAllOrders(visitId);

  const ordersWithQty = await Promise.all(
    data.map(async order => {
      const totalQty = await getTotalQty(order.id);
      return {
        ...order,
        totalQty,
      };
    })
  );

  setOrders(ordersWithQty);
};


  

  const renderOrderItem = ({ item }) => {
    const gross = item.ptr * item.Product_Qty;

    return (
      <View style={styles.productCard}>
        <Image source={{ uri: item.image }} style={styles.productImage} />

        <View style={{ flex: 1 }}>
          <Text style={styles.productName}>{item.name}</Text>

          <View style={styles.priceRow}>
            <View>
              <Text style={styles.small}>PTR</Text>
              <Text style={styles.value}>₹{item.ptr}</Text>
            </View>

            <View>
              <Text style={styles.small}>QTY</Text>
              <Text style={styles.value}>{item.Product_Qty} (Pcs)</Text>
            </View>

            <View>
              <Text style={styles.small}>Gross Amount</Text>
              <Text style={styles.value}>₹{gross.toFixed(2)}</Text>
            </View>

            <View>
              <Text style={styles.small}>Net Amount</Text>
              <Text style={styles.value}>₹{gross.toFixed(2)}</Text>
            </View>
          </View>
        </View>
      </View>
    );
  };

  const renderOrder = ({ item }) => {
    return (
      <View style={styles.orderCard}>
        <Text style={styles.orderTitle}>
          Draft on {new Date(item.Order_Date).toDateString()}
        </Text>

        <View style={styles.row}>
          <View style={styles.iconBox}>
            <Icon name="receipt" size={28} color="#ff8c00" />
          </View>

          <View style={{ flex: 1 }}>
            <View style={styles.detailRow}>
              <Text style={styles.label}>Order No.</Text>
              <Text style={styles.value}>{item.id}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.label}>Order Date</Text>
              <Text style={styles.value}>
                {new Date(item.Order_Date).toDateString()}
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.label}>Total Net Amount</Text>
              <Text style={styles.value}>₹ {item.Total_Amount}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.label}>Total Order Qty Pcs</Text>
              <Text style={styles.value}>{item.totalQty}</Text>
            </View>
          </View>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={styles.viewBtn}
            onPress={() => openOrderDetails(item.id, item)}
          >
            <Text style={styles.viewText}>View Details</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.invoiceBtn}>
            <Text style={styles.invoiceText}>Download Invoice</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Order History</Text>

        <Icon name="shopping-cart" size={24} color="#fff" />
      </View>

      <View style={styles.body}>
        <View style={styles.search}>
          <TextInput
            placeholder="Search"
            placeholderTextColor="#000"
            style={styles.input}
          />
          <EvilIcons
            name="search"
            color="#000"
            size={24}
            style={styles.searchIcon}
          />
        </View>

        <FlatList
          data={orders}
          keyExtractor={item => item.id}
          renderItem={renderOrder}
          showsVerticalScrollIndicator={false}
        />

        {/* Order Details Modal */}
        <Modal
          visible={showModal}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalBox}>
              {/* Modal Header */}
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Order Details</Text>
                <TouchableOpacity onPress={() => setShowModal(false)}>
                  <Icon name="close" size={24} color="#777" />
                </TouchableOpacity>
              </View>

              

              
              <Text style={styles.itemsTitle}>Items</Text>

              <FlatList
                data={orderItems}
                keyExtractor={(item, index) => index.toString()}
                renderItem={renderOrderItem}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                  <Text style={styles.emptyText}>No items found</Text>
                }
                style={styles.itemsList}
              />

              {/* Total Amount */}
              {selectedOrder && orderItems.length > 0 && (
                <View style={styles.totalContainer}>
                  <Text style={styles.totalLabel}>Total Amount:</Text>
                  <Text style={styles.totalValue}>
                    ₹ {selectedOrder.Total_Amount}
                  </Text>
                </View>
              )}
            </View>
          </View>
        </Modal>
      </View>
    </View>
  );
};

export default OrderHistoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e40af',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },

  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },

  body: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 10,
  },

  search: {
    margin: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 25,
    paddingHorizontal: 15,
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
  },

  searchIcon: {
    position: 'absolute',
    right: 15,
  },

  orderCard: {
    backgroundColor: '#fff',
    margin: 10,
    padding: 12,
    borderRadius: 10,
    elevation: 2,
  },

  orderTitle: {
    fontWeight: '600',
    marginBottom: 10,
  },

  row: {
    flexDirection: 'row',
  },

  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#ff8c00',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },

  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 2,
  },

  label: {
    color: '#777',
  },

  // value: {
  //   fontWeight: '600',
  // },

  buttonRow: {
    flexDirection: 'row',
    marginTop: 10,
  },

  viewBtn: {
    flex: 1,
    backgroundColor: '#dbeafe',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 5,
  },

  invoiceBtn: {
    flex: 1,
    backgroundColor: '#e5e7eb',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },

  viewText: {
    color: '#1e40af',
  },

  invoiceText: {
    color: '#555',
  },

  input: {
    flex: 1,
    color: '#000',
  },

  orderSummary: {
    backgroundColor: '#f0f4ff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },

  orderSummaryText: {
    fontSize: 14,
    color: '#444',
    marginVertical: 2,
  },

  itemsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },

  itemsList: {
    maxHeight: 300,
  },

  orderItemCard: {
    marginBottom: 15,
  },

  orderItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },

  orderItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
    flex: 1,
  },

  orderItemQty: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },

  orderItemDetails: {
    backgroundColor: '#f9f9f9',
    padding: 10,
    borderRadius: 8,
  },

  orderItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 3,
  },

  orderItemLabel: {
    fontSize: 13,
    color: '#666',
  },

  orderItemValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },

  orderItemDivider: {
    height: 1,
    backgroundColor: '#e5e5e5',
    marginTop: 10,
  },

  emptyText: {
    textAlign: 'center',
    color: '#999',
    padding: 20,
  },

 
modalOverlay: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.4)',
  justifyContent: 'flex-end',
},

modalBox: {
  
  backgroundColor: '#fff',
  borderTopLeftRadius: 24,
  borderTopRightRadius: 24,
  padding: 20,
},

modalHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 16,
  paddingBottom: 12,
  borderBottomWidth: 1,
  borderBottomColor: '#e5e5e5',
},

modalTitle: {
  fontSize: 20,
  fontWeight: '700',
  color: '#1a1a2e',
},

// Product card — matches image layout
productCard: {
  flexDirection: 'row',
  backgroundColor: '#fff',
  padding: 12,
  borderRadius: 12,
  marginBottom: 12,
  borderWidth: 1,
  borderColor: '#e8edf8',
  elevation: 1,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.05,
  shadowRadius: 3,
},

productImage: {
  width: 60,
  height: 60,
  borderRadius: 8,
  marginRight: 12,
  resizeMode: 'contain',
},

productName: {
  fontWeight: '700',
  fontSize: 14,
  color: '#1a1a2e',
  marginBottom: 8,
},

// 2x2 grid layout matching image (PTR | Gross Amount / QTY | Net Amount)
priceRow: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: 8,
},

small: {
  fontSize: 11,
  color: '#888',
  marginBottom: 2,
},

value: {
  fontWeight: '700',
  fontSize: 13,
  color: '#1a1a2e',
},

totalContainer: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  top: 100,
 // paddingTop: 12,
  borderTopWidth: 1,
  borderTopColor: '#e5e5e5',
},

totalLabel: {
  fontSize: 15,
  fontWeight: '700',
  color: '#333',
},

totalValue: {
  fontSize: 17,
  fontWeight: '700',
  color: '#1e40af',
},
});
