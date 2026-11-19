const express = require('express');
const router = express.Router();

router.post('/foodData', (req, res) => {
    try {
        if (!global.food_items || !global.foodCategory) {
            return res.status(503).json({ success: false, error: 'Food data is not available yet' });
        }
        return res.json([global.food_items, global.foodCategory])
    }
    catch (err) {
        console.error(err)
        return res.status(500).json({ success: false, error: "Server error" });
    }
})

module.exports = router;