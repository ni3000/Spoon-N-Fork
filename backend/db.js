const mongoose = require('mongoose');
const mongoURI = process.env.MONGO_URL;

const mongoDB = async () => {
    if (!mongoURI) {
        throw new Error('MONGO_URL is not configured');
    }

    await mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true });
    const [foodItems, foodCategories] = await Promise.all([
        mongoose.connection.db.collection('food_items').find({}).toArray(),
        mongoose.connection.db.collection('foodCategory').find({}).toArray()
    ]);

    global.food_items = foodItems;
    global.foodCategory = foodCategories;
    console.log('Connected to Database Successfully');
}

module.exports = mongoDB;

