const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const foodCatalog = require('../../frontend/src/data/foodCatalog.json');

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const updateFoodCatalog = async () => {
    if (!process.env.MONGO_URL) {
        throw new Error('MONGO_URL is not configured in backend/.env');
    }

    await mongoose.connect(process.env.MONGO_URL);
    const collection = mongoose.connection.db.collection('food_items');
    const missingItems = [];
    const verificationFailures = [];
    let verifiedEntries = 0;
    let matchedCount = 0;
    let updatedCount = 0;

    for (const [name, details] of Object.entries(foodCatalog)) {
        const filter = { name: new RegExp(`^${escapeRegex(name)}$`, 'i') };
        const result = await collection.updateMany(filter, {
            $set: {
                description: details.description,
                img: details.img
            }
        });

        matchedCount += result.matchedCount;
        updatedCount += result.modifiedCount;
        if (result.matchedCount === 0) {
            missingItems.push(name);
            continue;
        }

        const savedRecords = await collection.find(filter).project({ description: 1, img: 1 }).toArray();
        const valuesMatch = savedRecords.every((record) =>
            record.description === details.description && record.img === details.img
        );
        if (valuesMatch) {
            verifiedEntries += 1;
        } else {
            verificationFailures.push(name);
        }
    }

    console.log(`Updated ${updatedCount} food record(s); matched ${matchedCount}; verified ${verifiedEntries} catalog entries.`);
    if (missingItems.length > 0) {
        console.error(`No matching MongoDB records found for: ${missingItems.join(', ')}`);
        process.exitCode = 1;
    }
    if (verificationFailures.length > 0) {
        console.error(`Saved values did not verify for: ${verificationFailures.join(', ')}`);
        process.exitCode = 1;
    }
};

updateFoodCatalog()
    .catch((error) => {
        console.error('Unable to update the MongoDB food catalog:', error.message);
        process.exitCode = 1;
    })
    .finally(() => mongoose.disconnect());
