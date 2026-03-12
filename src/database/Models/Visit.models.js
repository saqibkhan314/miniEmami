import { Model } from '@nozbe/watermelondb'
import { field } from '@nozbe/watermelondb/decorators'

export default class Visit extends Model {
  static table = 'Visit'

  @field('Visit_SF_Id') VisitSFId
  @field('Beatday_Id') beatId

  @field('Visit_Name') visitName
  @field('owner_number') ownerNumber

  @field('Visit_Lat') visitLat
  @field('Visit_Long') visitLong

  @field('Visit_Class') visitClass
  @field('Visit_Channel') visitChannel
  @field('Visit_Sub_Channel') visitSubChannel

  @field('Visit_Address') visitAddress
  @field('Visit_Status') visitStatus

  @field('Visit_CheckIn_Time') checkInTime
  @field('Visit_Checkout_Time') checkOutTime

  @field('Visit_CheckIn_Lat') checkInLat
  @field('Visit_CheckIn_Long') checkInLong

  @field('Visit_CheckOut_Lat') checkOutLat
  @field('Visit_CheckOut_Long') checkOutLong

  @field('Visit_CheckIn_Image') checkInImage
}