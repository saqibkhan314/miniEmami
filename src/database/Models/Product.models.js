import { Model } from '@nozbe/watermelondb'
import { field } from '@nozbe/watermelondb/decorators'

export default class Product extends Model {
  static table = 'Product'

  @field('Product_SF_Id') ProductSFId
  @field('Product_Name') productName

  @field('Product_Image') productImage
  @field('Product_Price') productPrice

  @field('Product_Stock_Qty') stockQty
  @field('Product_Stock_Category') category
}