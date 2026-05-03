const express = require("express");
const router = express.Router();

const {
  createBooking,
  getBookings,
  updateBooking,
  cancelBooking,
} = require("../controllers/bookings.controller");

router.post("/createBooking", createBooking);
router.get("/", getBookings);
// router.put("/:photographerID", updateBooking);
router.put("/:id", cancelBooking);

module.exports = router;
