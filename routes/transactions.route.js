const express = require("express");
const router = express.Router();

const {
  createTransaction,
  getTransactions,
  completeTransaction,
} = require("../controllers/transactions.controller");

router.post("/createTransaction", createTransaction);
router.get("/", getTransactions);
router.put("/:id", completeTransaction);

module.exports = router;
