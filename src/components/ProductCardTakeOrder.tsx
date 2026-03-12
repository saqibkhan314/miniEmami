import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';
import React, { useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';

const ProductCardTakeOrder = ({ product, onQtyChange  }) => {
  const [qty, setQty] = useState(0);
  const [type, setType] = useState('unit');

  console.log(' product.productImage  =====>>>>> ',  product.productImage );


  console.log('products in ProductCardTakeOrder  =========>>>>>>>>> ', product);
  

  const increase = () => {
    const newQty = qty + 1
    setQty(newQty)
    onQtyChange(product.id, newQty)
  }

  const decrease = () => {
    const newQty = qty > 0 ? qty - 1 : 0
    setQty(newQty)
    onQtyChange(product.id, newQty)
  }
  

  return (
    <View style={styles.card}>
      <View style={styles.header}>
       <Image
 source={{ uri: product.image }}
 style={styles.image}
/>

        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{product.name}</Text>
         
        </View>

        <View style={styles.stockDot} />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Stock</Text>
        <Text style={styles.value}>{product.stock}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>PTR</Text>
         <Text style={styles.price}>₹{product.price}</Text>
      </View>

      {/* <View style={styles.toggleRow}>
        <TouchableOpacity
          style={[styles.toggleBtn, type === 'case' && styles.active]}
          onPress={() => setType('case')}
        >
          <Text style={type === 'case' ? styles.activeText : styles.btnText}>
            Case
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.toggleBtn, type === 'unit' && styles.active]}
          onPress={() => setType('unit')}
        >
          <Text style={type === 'unit' ? styles.activeText : styles.btnText}>
            Unit
          </Text>
        </TouchableOpacity>
      </View> */}

      {/* <View style={styles.qtyRow}>
        <TouchableOpacity
          style={styles.circle}
          onPress={() => setQty(qty > 0 ? qty - 1 : 0)}
        >
          <Icon name="remove" size={18} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.qty}>{qty}</Text>

        <TouchableOpacity style={styles.circle} onPress={() => setQty(qty + 1)}>
          <Icon name="add" size={18} color="#fff" />
        </TouchableOpacity>
      </View> */}

      <View style={styles.qtyRow}>

<TouchableOpacity style={styles.circle} onPress={decrease}>
  <Icon name="remove" size={18} color="#fff"/>
</TouchableOpacity>

<Text style={styles.qty}>{qty}</Text>

<TouchableOpacity style={styles.circle} onPress={increase}>
  <Icon name="add" size={18} color="#fff"/>
</TouchableOpacity>

</View>
    </View>
  );
}; // 

export default ProductCardTakeOrder;

const styles = StyleSheet.create({
  card: {
    width: '47%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 10,
    margin: 6,
    elevation: 3,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  image: {
    width: 40,
    height: 40,
    marginRight: 6,
  },

  name: {
    fontWeight: '600',
    fontSize: 12,
  },

  price: {
    color: '#000000',
    fontSize: 12,
    fontWeight: '600'
  },

  stockDot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: 'green',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },

  label: {
    fontSize: 12,
    color: '#555',
    paddingLeft: 20,
    fontWeight: '600',
  },

  value: {
    fontWeight: '600',
    fontSize: 12
  },

  ptr: {
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 10,
    borderRadius: 6,
  },

  toggleRow: {
    flexDirection: 'row',
    marginTop: 8,
  },

  toggleBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#1e40af',
    paddingVertical: 4,
    borderRadius: 6,
    alignItems: 'center',
    marginHorizontal: 2,
  },

  active: {
    backgroundColor: '#1e40af',
  },

  btnText: {
    color: '#1e40af',
  },

  activeText: {
    color: '#fff',
  },

  qtyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    backgroundColor: '#e6eaf8',
    height:35,
    borderRadius: 50
  },

  circle: {
    backgroundColor: '#1e40af',
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10
  },

  qty: {
    fontSize: 16,
  },
});
