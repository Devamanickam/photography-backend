const mongoose = require("mongoose");

const bookingsSchema = mongoose.Schema({
  clientID: {
    type: String,
    require: true,
  },
  clientName: {
    type: String,
    require: true,
  },
  clientName: {
    type: String,
    require: true,
  },
  clientEmail: {
    type: String,
    require: true,
  },
  clientPhone: {
    type: Number,
    require: true,
  },
  photographerID: {
    type: String,
    require: true,
  },
  photographerName: {
    type: String,
    require: true,
  },
  photographerEmail: {
    type: String,
    require: true,
  },
  photographerPhone: {
    type: Number,
    require: true,
  },
  eventName: {
    type: String,
    require: true,
  },
  eventDate: {
    type: Date,
    required: true,
  },
  price: {
    type: String,
    require: true,
  },
  area: {
    type: String,
    require: true,
  },
  district: {
    type: String,
    require: true,
  },

  bookingStatus: {
    type: String,
    require: true,
    default: "pending",
  },
  reminder: {
    type: Boolean,
    require: true,
    default: false,
  },
  reason: {
    type: String,
    require: false,
  },
  clientAvatar: {
    type: String,
    require: true,
  },
  photographerAvatar: {
    type: String,
    require: true,
  },
  comments: {
    type: String,
    require: false,
    default: "No comments",
  },
});

const Bookings = mongoose.model("Bookings", bookingsSchema, "bookings");
module.exports = Bookings;
