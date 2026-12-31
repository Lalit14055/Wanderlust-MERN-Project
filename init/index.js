const mongoose = require('mongoose');
const initData = require("./data.js");
const Listing = require("../models/listing.js"); 

main()
.then(()=>{
    console.log("Database connected");
}).catch((err)=>{
    console.log(err);
});
async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({
        ...obj,
        owner: "6b34d29ce5a8319419e2b1a6",
    }));
    await Listing.insertMany(initData.data);
    console.log("Database was initialized");
};
initDB();