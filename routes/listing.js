const express = require("express");
const router = express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const { listingSchema,reviewSchema } = require('../schema.js');
const Listing = require('../models/listing.js');
const {isLoggedIn,isOwner} = require("../middleware.js");
const multer = require("multer");
const {storage}=require("../cloudConfig.js");
const upload = multer({storage});
const geocode = require("../utils/geocode.js");
// const { isLoggedIn, isOwner } = require("../middleware.js");

//Index Route (with search)
router.get("/", wrapAsync(async (req,res)=>{
    const q = typeof req.query.q === "string" ? req.query.q.trim().slice(0, 100) : "";
    let filter = {};

    if (q) {
        // escape special characters so input is matched as plain text
        const safe = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const regex = new RegExp(safe, "i");
        filter = { $or: [{ title: regex }, { location: regex }, { country: regex }] };
    }

    const allListings = await Listing.find(filter);
    res.render("listings/index.ejs", { allListings, q });
}));

// New Route
router.get("/new",isLoggedIn,(req,res)=>{
    res.render("listings/new.ejs");
});

//Show Route
router.get("/:id",async (req,res)=>{
    const {id} = req.params;
    const listing = await Listing.findById(id)
    .populate({
        path:"reviews",
        populate:{
            path:"author"
        },
    })
    .populate("owner");
    res.render("listings/show.ejs",{listing});
    console.log(listing);
});

//Create Route
//Create Route
router.post("/", isLoggedIn, upload.single("listing[image]"), wrapAsync(async (req, res) => {
    listingSchema.validate(req.body);
    const newListing = new Listing(req.body);
    newListing.owner = req.user._id;
    newListing.image = { url: req.file.path, filename: req.file.filename };
    newListing.geometry = await geocode(newListing.location, newListing.country);
    await newListing.save();
    req.flash("success", "New Listing Created !");
    res.redirect("/listings");
}));

//Edit Route
router.get("/:id/edit",isLoggedIn,async (req,res)=>{
    const {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs",{listing});
});

//Update Route
router.put("/:id", isLoggedIn, isOwner, upload.single("listing[image]"), wrapAsync(async (req, res) => {
    const { id } = req.params;

    // 1. update the text fields
    const data = req.body.listing || req.body;
    delete data.image;
    delete data.owner;
    const listing = await Listing.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    const updated = await Listing.findById(id);
    updated.geometry = await geocode(updated.location, updated.country);
    await updated.save();

    // 2. update the image, only if a new one was uploaded
    if (req.file) {
        listing.image = { url: req.file.path, filename: req.file.filename };
        await listing.save();
    }

    req.flash("success", "Listing updated!");
    res.redirect(`/listings/${id}`);
}));

//Delete Route
router.delete("/:id",isLoggedIn,isOwner,async (req,res)=>{
    const {id} = req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
});

module.exports=router;