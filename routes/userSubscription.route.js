const express = require("express");
const router = express.Router();

const {
  createUserSubscription,
  getUserSubscription,
} = require("../controllers/userSubscription.controller");

router.post("/createUserSubscription", createUserSubscription);
router.get("/", getUserSubscription);

module.exports = router;
