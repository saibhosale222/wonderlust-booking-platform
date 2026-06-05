const mongoose = require("mongoose");
const { data: sampleListings } = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wonderlust";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

async function initDB() {
  await Listing.deleteMany({});
  const updatedData = sampleListings.map(({ _id, ...obj }) => ({
    ...obj,
    owner: "69cea6e4d68d96d8a65879ea",
  }));

  await Listing.insertMany(updatedData);

  console.log("Data initialized successfully");
}

initDB();
