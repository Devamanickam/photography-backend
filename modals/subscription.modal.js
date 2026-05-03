const mongoose = require("mongoose");

// const SubscriptionSchema = mongoose.Schema({
//   name: { type: String, required: true }, // "Annual", "6-Month"
//   razorpayPlanId: { type: String, required: true }, // Plan ID from Razorpay
//   duration: { type: Number, required: true }, // in months
//   price: { type: Number, required: true }, // in INR
//   features: [String],
//   isActive: { type: Boolean, default: true },
// });

const SubscriptionSchema = mongoose.Schema({
  userName: {
    type: String,
  },
  userId: {
    type: String,
  },
  planName: {
    type: String,
    require: true,
  },
  planPrice: {
    type: Number,
    require: true,
  },
  duration: {
    type: Number,
    require: true,
  },
  description1: {
    type: String,
  },
  description2: {
    type: String,
  },
  description3: {
    type: String,
  },
  startDate: {
    type: Date,
  },
  endDate: {
    type: Date,
  },
  price: {
    type: Number,
  },
});

const Subscription = mongoose.model(
  "Subscription",
  SubscriptionSchema,
  "subscription"
);

module.exports = Subscription;
