const mongoose = require("mongoose");

const gallerySchema = new mongoose.Schema({
  eventImage: {
    type: String,
    require: true,
  },
  event: {
    type: String,
    require: true,
  },
  title: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    required: true,
  },
  area: {
    type: String,
    require: true,
  },
  district: {
    type: String,
    require: true,
  },
  userId: {
    type: String,
    require: true,
  },
  userAvatar: {
    type: String,
    require: false,
  },
  userName: {
    type: String,
    require: true,
  },
});

const Gallery = mongoose.model("Gallery", gallerySchema, "gallery");
module.exports = Gallery;
