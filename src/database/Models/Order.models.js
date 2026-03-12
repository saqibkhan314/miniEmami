import { Model } from '@nozbe/watermelondb'
import { field } from '@nozbe/watermelondb/decorators'

export default class Order extends Model {
  static table = 'Order'

  @field('Order_SF_Id') OrderSFId
  @field('Visit_Id') visitId

  @field('Order_Date') orderDate
  @field('Total_Amount') totalAmount
}