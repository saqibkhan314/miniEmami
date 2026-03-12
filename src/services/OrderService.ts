import { Q } from '@nozbe/watermelondb/index.js';
import {database} from '../database/DB.js';




export const createOrder = async (visitId, totalAmount) => {

  console.log('visitId in create order ======>>>>>> ',visitId);
  console.log('totalAmount in create order ======>>>>>> ',totalAmount);
  

  const orderCollection = database.collections.get('Order');

  console.log('orderCollection =====>>>>>> ', orderCollection);
  

  return await database.write(async () => {

    const newOrder = await orderCollection.create(order => {

      console.log('order before saved =====>>>>> ', order);
      

      console.log('Date.now().toString(); ====>>>>> ',Date.now().toString());
      

      order.OrderSFId = Date.now().toString();

      order.visitId = visitId;  
      order.orderDate = new Date().toISOString();

      order.totalAmount = totalAmount;

    });

    console.log('newOrder ======>>>>> ', newOrder);
    

    return newOrder;

  });

};


// export const getAllOrders = async (visitId) => {

//   const orderCollection = database.collections.get('Order');

//   const orders = await orderCollection.query().fetch();

//   return orders.map(o => o._raw);

// };



export const getAllOrders = async (visitId) => {
  const orderCollection = database.collections.get('Order');

  const orders = await orderCollection
    .query(Q.where('visit_id', visitId))
    .fetch();

  return orders.map(o => o._raw);
};



// export const getAllOrders = async (visitId) => {

//     console.log("visitId received =====>>", visitId);

//   const orderCollection = database.collections.get('Order');

//   const orders = await orderCollection
//     .query(Q.where('Visit_Id', visitId))
//     .fetch();

//     console.log("all orders =====>>", orders.map(o => o._raw));

//   return orders.map(o => o._raw);

// };




