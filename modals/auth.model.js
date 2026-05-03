const mongoose = require("mongoose");

const authSchema = new mongoose.Schema({
  name: {
    type: String,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  phone: {
    type: Number,
  },
  userType: {
    type: String,
    default: "customer",
  },
  events: {
    type: Array,
    default: [],
  },
  experience: {
    type: Number,
    default: 0,
  },
  businessName: {
    type: String,
    default: "",
  },
  // location: {
  //   type: String,
  //   default: "",
  // },
  district: {
    type: String,
    default: "",
    require: false,
  },
  area: {
    type: String,
    default: "",
    require: false,
  },
  avatar: {
    type: String,
    require: false,
  },
  bio: {
    type: String,
    default: "",
  },
  availability: {
    type: String,
    default: "all-day",
  },
  attended: {
    type: String,
    default: "",
    require: false,
  },
  inPrice: {
    type: String,
    default: "",
    require: false,
  },
  proof: {
    type: String,
    default: "",
  },
});

const User = mongoose.model("User", authSchema, "user");
module.exports = User;
