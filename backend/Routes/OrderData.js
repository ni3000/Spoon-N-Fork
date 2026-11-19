const express = require('express');
const router = express.Router();
const Order = require('../models/Orders');
const User = require('../models/User');
const fetchUser = require('../middleware/fetchdetails');

const getAuthenticatedEmail = async (req) => {
    const user = await User.findById(req.user.id).select('email');
    return user ? user.email : null;
};

router.post('/orderData', fetchUser, async (req, res) => {
    try {
        if (!Array.isArray(req.body.order_data) || req.body.order_data.length === 0) {
            return res.status(400).json({ success: false, error: 'Order items are required' });
        }

        const email = await getAuthenticatedEmail(req);
        if (!email) {
            return res.status(401).json({ success: false, error: 'Invalid Auth Token' });
        }

        const items = req.body.order_data.map((item) => ({
            name: item.name,
            qty: Number(item.qty),
            size: item.size,
            price: Number(item.price),
            img: item.img
        })).filter((item) =>
            item.name &&
            Number.isFinite(item.qty) &&
            item.qty > 0 &&
            Number.isFinite(item.price) &&
            item.price >= 0
        );

        if (items.length === 0) {
            return res.status(400).json({ success: false, error: 'Order items are invalid' });
        }

        const newOrder = { orderDate: new Date(), items };
        const existingOrder = await Order.findOne({ email });

        if (!existingOrder) {
            await Order.create({ email, orders: [newOrder] });
        } else {
            await Order.findOneAndUpdate(
                { email },
                { $push: { orders: newOrder } }
            );
        }

        return res.json({ success: true });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, error: 'Server Error' });
    }
});

router.post('/myOrderData', fetchUser, async (req, res) => {
    try {
        const email = await getAuthenticatedEmail(req);
        if (!email) {
            return res.status(401).json({ success: false, error: 'Invalid Auth Token' });
        }

        const orderRecord = await Order.findOne({ email });
        return res.json({ orderData: orderRecord ? orderRecord.orders : [] });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, error: 'Server Error' });
    }
});

module.exports = router;
