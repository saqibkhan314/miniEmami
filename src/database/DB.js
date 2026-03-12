import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite'
import { mySchema } from './Schema/Schema.js'
import { Database } from '@nozbe/watermelondb'
import Beat from './Models/Beat.models.js'
import Visit from './Models/Visit.models.js'
import Product from './Models/Product.models.js'
import Order from './Models/Order.models.js'
import OrderItem from './Models/OrderItem.models.js'
const adapter = new SQLiteAdapter({
    schema: mySchema
})

export const database = new Database({
    adapter,
    modelClasses: [Beat, Visit, Product, Order, OrderItem],
    actionEnabled: true
})