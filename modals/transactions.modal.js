const mongoose = require("mongoose");

const transactionsSchema = new mongoose.Schema({
  photographerId: {
    type: String,
    require: true,
  },
  clientId: {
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
    type: String,
    require: true,
  },
  eventName: {
    type: String,
    require: true,
  },
  date: {
    type: Date,
    require: true,
  },
  payment: {
    type: String,
  },
  status: {
    type: String,
  },
  amount: {
    type: String,
    require: true,
  },
});

const Transactions = mongoose.model(
  "Transactions",
  transactionsSchema,
  "transactions"
);

module.exports = Transactions;
