const Listing = require("../models/listing");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapBoxToken = process.env.MAPBOX_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapBoxToken });

module.exports.index = async (req, res, next) => {
  try {
    const { category, search } = req.query;

    let filter = {};
    if (category) {
      filter.category = category;
    }
    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    const allListings = await Listing.find(filter);

    res.render("listings/index", { allListings, category, search });
  } catch (err) {
    next(err);
  }
};

module.exports.newRenderForm = (req, res) => {
  res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  const listingData = await Listing.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })

    .populate("owner");

  if (!listingData) {
    req.flash("error", "Cannot find that listing!");
    return res.redirect("/listings");
  }

  res.render("listings/show.ejs", { listingData });
};

module.exports.createListing = async (req, res) => {
  let response = await geocodingClient
    .forwardGeocode({
      query: req.body.listing.location,
      limit: 2,
    })
    .send();

  let newlisting = new Listing(req.body.listing);

  if (req.file) {
    newlisting.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
  }
  newlisting.owner = req.user._id;
  newlisting.geometry = response.body.features[0].geometry;
  let savedListing = await newlisting.save();
  console.log(savedListing);

  req.flash("success", "Successfully made a new listing");
  res.redirect("/listings");
};

module.exports.editRenderForm = async (req, res) => {
  let { id } = req.params;
  const listingEdit = await Listing.findById(id);
  if (!listingEdit) {
    req.flash("error", "Cannot find that listing!");
    return res.redirect("/listings");
  }
  let originalImage = listingEdit.image.url.replace(
    "/upload",
    "/upload/w_300,h_250",
  );
  req.flash("success", "Successfully Edited the listing");
  res.render("listings/edit.ejs", { listingEdit, originalImage });
};

module.exports.updateListing = async (req, res) => {
  let { id } = req.params;
  let updatedListing = await Listing.findByIdAndUpdate(id, {
    ...req.body.listing,
  });
  if (typeof req.file !== "undefined") {
    updatedListing.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
  }
  await updatedListing.save();
  req.flash("success", "Successfully Updated the listing");
  res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
  let { id } = req.params;
  const deletedListing = await Listing.findByIdAndDelete(id);
  req.flash("success", "Successfully deleted the listing");
  res.redirect("/listings");
};


