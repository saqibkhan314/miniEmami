// import {database} from '../database/DB.js';

// export const createOrderItems = async (orderId, cart) => {

//   const orderItemCollection = database.collections.get('OrderItem');

//   await database.write(async () => {

//     for (const productId in cart) {

//       const qty = cart[productId];

//       if (qty > 0) {

//         await orderItemCollection.create(item => {

//           item.OrderItemSFId = Date.now().toString();
//           item.orderId = orderId;

//           item.productId = productId;
//           item.productQty = qty;

//         });

//       }

//     }

//   });

// };















import { database } from '../database/DB.js';

export const createOrderItems = async (orderId, cart) => {

//  console.log("Creating order for visit:", visitId);

  const orderItemCollection = database.collections.get('OrderItem');

  await database.write(async () => {

    for (const productId in cart) {

      const qty = cart[productId];

      console.log('Processing ProductId =====>>', productId);
      console.log('Quantity =====>>', qty);

      if (qty > 0) {

        const createdItem = await orderItemCollection.create(item => {

          item.OrderItemSFId = Date.now().toString();
          item.orderId = orderId;

          item.productId = productId;
          item.productQty = qty;

        });

        console.log('OrderItem created =====>>', createdItem);

      }

    }

  });

  console.log('All OrderItems created successfully');

};





export const getOrderItemsByOrderId = async (orderId) => {

  console.log('orderId =====>>>>> ', orderId);
  

  const orderItemCollection = database.collections.get('OrderItem');

  const items = await orderItemCollection
    .query()
    .fetch();

    console.log('items in getOrderItemsByOrderId =====>>>> ',items);
    

  const filtered = items.filter(i => i.orderId === orderId);

  return filtered.map(i => i._raw);

};