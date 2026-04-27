const express = require("express");
const {
  createBooking,
  getBookingsByUser,
  cancelBooking,
} = require("../controllers/bookingController");

const router = express.Router();

// Create a booking
router.post("/", createBooking);

// Get bookings for a user
router.get("/user/:userId", getBookingsByUser);

// Cancel a booking
router.put("/cancel/:bookingId", cancelBooking);

module.exports = router;