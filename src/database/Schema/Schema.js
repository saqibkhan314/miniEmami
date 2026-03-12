const { appSchema, tableSchema } = require('@nozbe/watermelondb');

export const mySchema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: 'Beat',
      columns: [
        { name: 'Beat_SF_Id', type: 'number' , isIndexed: true},
        { name: 'Beatday_Name', type: 'string' },
        { name: 'Beatday_Date', type: 'string', isIndexed: true },
      ],
    }),
    tableSchema({
      name: 'Visit',
      columns: [
        { name: 'Visit_SF_Id', type: 'number' , isIndexed: true},
        { name: 'Beatday_Id', type: 'number' , isIndexed: true},

        { name: 'Visit_Name', type: 'string' },
         { name: 'owner_number', type: 'string'},

        { name: 'Visit_Lat', type: 'string' },
        { name: 'Visit_Long', type: 'string' },

        { name: 'Visit_Class', type: 'string' },
        { name: 'Visit_Channel', type: 'string' },
        { name: 'Visit_Sub_Channel', type: 'string'},

        { name: 'Visit_Address', type: 'string' },
        { name: 'Visit_Status', type: 'string' },

        { name: 'Visit_CheckIn_Time', type: 'number' },
        { name: 'Visit_Checkout_Time', type: 'number' },

        { name: 'Visit_CheckIn_Lat', type: 'number' },
        { name: 'Visit_CheckIn_Long', type: 'number' },

        { name: 'Visit_CheckOut_Lat', type: 'number' },
        { name: 'Visit_CheckOut_Long', type: 'number' },

        { name: 'Visit_CheckIn_Image', type: 'string' },
      ],
    }),

    tableSchema({
      name: 'Product',
      columns: [
        { name: 'Product_SF_Id', type: 'number' , isIndexed: true},
        { name: 'Product_Name', type: 'string' , isIndexed: true},

        { name: 'Product_Image', type: 'string' },
         { name: 'Product_Price', type: 'number'},

        { name: 'Product_Stock_Qty', type: 'number' , isIndexed: true},
        { name: 'Product_Stock_Category', type: 'string', isIndexed: true },
      ],
    }),

    tableSchema({
      name: 'Order',
      columns: [
        { name: 'Order_SF_Id', type: 'string' , isIndexed: true},
        { name: 'Visit_Id', type: 'string' , isIndexed: true},

        { name: 'Order_Date', type: 'string' },
         { name: 'Total_Amount', type: 'number'},

      ],
    }),
    tableSchema({
      name: 'OrderItem',
      columns: [
        { name: 'OrderItem_SF_Id', type: 'string' , isIndexed: true},
        { name: 'Order_Id', type: 'string' , isIndexed: true},

        { name: 'Product_Id', type: 'string' , isIndexed: true},
         { name: 'Product_Qty', type: 'number' },

      ],
    }),

  ],
});
