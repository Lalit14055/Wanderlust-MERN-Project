const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });
const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const geocode = require("../utils/geocode.js");

// use the same database URL as in your app.js
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    await mongoose.connect(MONGO_URL);

    const listings = await Listing.find({ "geometry.coordinates.0": { $exists: false } });
    console.log(`Listings to update: ${listings.length}`);

    for (const listing of listings) {
        try {
            const geometry = await geocode(listing.location, listing.country);
            if (!geometry) {
                console.log("Not found:", listing.title);
                continue;
            }
            await Listing.updateOne({ _id: listing._id }, { geometry });
            console.log("Updated:", listing.title);
        } catch (err) {
            console.log("Failed:", listing.title, err.message);
        }
    }

    await mongoose.disconnect();
}

main().catch(console.error);