import { Q } from '@nozbe/watermelondb/index.js'
import {database} from '../database/DB.js'
import Product from '../database/Models/Product.models.js'


export const addProduct = async (product) => {

  const productsCollection = database.collections.get('Product')


  await database.write(async () => {

    const newProduct = await productsCollection.create(p => {

      p.ProductSFId = Date.now()
      p.productName = product.name
      p.productPrice = product.price
      p.stockQty = product.qty
      p.productImage = product.image
      p.category = product.category

    })

    console.log('Product Saved ===>>>', newProduct)

  })

}


export const fetchAllProducts = async () => {

  const productsCollection = database.collections.get('Product');

  const products = await productsCollection.query().fetch();
     
  console.log('products ====>>>>> ', products);
  
    

  return products;
};






export const observeProducts = () => {
  return database.collections.get('Product').query().observe();
 
};


export const deleteProduct = async (product) => {
  await database.write(async ()=> {
    await product.destroyPermanently();
  })
}

// export const updateProduct = async (Product, updatedData) => {
//   await database.write(async () => {

//     await Product.update(p => {

//       p.productName = updatedData.name
//       p.productPrice = updatedData.price
//       p.stockQty = updatedData.qty
//       p.category = updatedData.category
//       p.productImage = updatedData.image 
//     })

//   })
// }








export const updateProduct = async (product, updatedData) => {
  await database.write(async () => {
    await product.update(p => {
      p.stockQty = updatedData.qty;
    });
  });
};








export const getProductsByIds = async (productIds) => {

  const productCollection = database.collections.get('Product')

  const products = await productCollection
    .query(Q.where('id', Q.oneOf(productIds)))
    .fetch()


    console.log('products =======>>>>>>>>>>  ',products);
    

  return products.map(p => p._raw)

}