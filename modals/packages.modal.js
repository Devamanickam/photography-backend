const mongoose = require("mongoose");

const packagesSchema = new mongoose.Schema({
  title: {
    type: String,
    require: true,
  },
  userId: {
    type: String,
    require: true,
  },
  img: {
    type: String,
    require: true,
  },
  content: {
    type: String,
    require: true,
  },
  price: {
    type: String,
    require: true,
  },
});

const Packages = mongoose.model("Packages", packagesSchema, "packages");
module.exports = Packages;
