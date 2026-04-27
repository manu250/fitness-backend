const Booking = require("../models/Booking");
const FitnessClass = require("../models/FitnessClass");

// Create a booking
const createBooking = async (req, res) => {
  try {
    const { user, fitnessClass } = req.body;

    // Check if class exists
    const fitnessClassData = await FitnessClass.findById(fitnessClass);
    if (!fitnessClassData) {
      return res.status(404).json({ message: "Class not found" });
    }

    // Check available slots
    if (fitnessClassData.availableSlots <= 0) {
      return res.status(400).json({ message: "No slots available" });
    }

    // Create booking
    const booking = await Booking.create({
      user,
      fitnessClass,
      trainer: fitnessClassData.trainer,
    });

    // Decrement available slots
    fitnessClassData.availableSlots -= 1;
    await fitnessClassData.save();

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get bookings by user
const getBookingsByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const bookings = await Booking.find({ user: userId })
      .populate({
        path: "fitnessClass",
        select: "title classType date time",
      })
      .populate({
        path: "trainer",
        populate: {
          path: "user",
          select: "name email",
        },
      });

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cancel a booking
const cancelBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.status === "cancelled") {
      return res.status(400).json({ message: "Booking already cancelled" });
    }

    booking.status = "cancelled";
    await booking.save();

    // Increment available slots
    const fitnessClass = await FitnessClass.findById(booking.fitnessClass);
    fitnessClass.availableSlots += 1;
    await fitnessClass.save();

    res.status(200).json({ message: "Booking cancelled successfully", booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBooking,
  getBookingsByUser,
  cancelBooking,
};