// const mongoose = require('mongoose');
// const Schema = mongoose.Schema;
// const listingSchema = new Schema({
//     title: {
//         type: String,
//         required: true
//     },
//     image: {
//         type: String,
//         default: "https://unsplash.com/illustrations/frozen-river-in-snowy-mountain-landscape-p3NL5vydmgM",
//         set: (v) => v==="" ? "https://unsplash.com/illustrations/frozen-river-in-snowy-mountain-landscape-p3NL5vydmgM" : v,
//     },
//     description: {
//         type: String,
       
//     },
//     price: {
//         type: Number,
//     },
//     location: {
//         type: String,
//     },
//     country: {
//         type: String,

//     }
// });

// const Listing = mongoose.model('Listing', listingSchema);
// module.exports = Listing;

const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const Review = require("./review.js");

const defaultImage =
    "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=800&q=60";

const listingSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    image: {
       url:String,
       filename:String,
    },
    description: {
        type: String
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    location: {
        type: String
    },
    country: {
        type: String
    },
    geometry: {
    type: { type: String, enum: ["Point"] },
    coordinates: { type: [Number] },
    },

    reviews : [
        {
            type: Schema.Types.ObjectId, 
            ref : "Review",
        },
    ],
    owner : {
        type:Schema.Types.ObjectId,
        ref :"User",
    },
    geometry: {
    type: { type: String, enum: ["Point"] },
    coordinates: { type: [Number] },
    },
});

listingSchema.post("findOneAndDelete",async (listing) =>{
    if(listing){
         await Review.deleteMany({_id  : {$in : listing.reviews}});
    }
});

const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;