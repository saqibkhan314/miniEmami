import { Model } from '@nozbe/watermelondb'
import { field } from '@nozbe/watermelondb/decorators'

export default class OrderItem extends Model {
  static table = 'OrderItem'

  @field('OrderItem_SF_Id') OrderItemSFId
  @field('Order_Id') orderId

  @field('Product_Id') productId
  @field('Product_Qty') productQty
}