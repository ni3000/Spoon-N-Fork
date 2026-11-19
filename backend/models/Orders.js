// const mongoose = require('mongoose')

// const { Schema } = mongoose;

// const OrderSchema = new Schema({
//     email: {
//         type: String,
//         required: true,
//         unique: true
//     },
//     order_data: {
//         type: Array,
//         required: true,
//     },

// });

// module.exports = mongoose.model('order', OrderSchema)

const mongoose = require('mongoose')

const OrderSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    orders: [
        {
            orderDate: {
                type: Date,
                default: Date.now
            },
            items: [
                {
                    name: String,
                    qty: Number,
                    size: String,
                    price: Number,
                    img: String
                }
            ]
        }
    ]
})

module.exports = mongoose.model('Order', OrderSchema)