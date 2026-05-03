const mongoose = require("mongoose");

const UserSubscriptionSchema = mongoose.Schema({
  userName: {
    type: String,
    require: true,
  },
  transactionId: {
    type: String,
    require: true,
  },
  receiptId: {
    type: String,
    require: true,
  },
  invoiceId: {
    type: String,
    require: true,
  },
  upiId: {
    type: String,
    require:true
  },
  planName: {
    type: String,
    require: true,
  },
  price: {
    type: Number,
    require: true,
  },
  duration: {
    type: Number,
    require: true,
  },
  transactionDate: {
    type: Date,
    require: true,
  },
  userPhone: {
    type: Number,
    require: true,
  },
});

const Subscription = mongoose.model(
  "UserSubscription",
  UserSubscriptionSchema,
  "userSubscription"
);

module.exports = Subscription;
