const express = require("express");
const router = express.Router();

const {
  createSubscription,
  getSubscriptions,
} = require("../controllers/subscription.controller");

router.post("/createSubscription", createSubscription);
router.get("/", getSubscriptions);

module.exports = router;
