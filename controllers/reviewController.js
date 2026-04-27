const Review = require("../models/Review");
const TrainerProfile = require("../models/TrainerProfile");

// Create a review
const createReview = async (req, res) => {
  try {
    const { user, trainer, rating, comment } = req.body;

    // Check if trainer exists
    const trainerExists = await TrainerProfile.findById(trainer);
    if (!trainerExists) {
      return res.status(404).json({ message: "Trainer not found" });
    }

    // Check if user already reviewed this trainer
    const existingReview = await Review.findOne({ user, trainer });
    if (existingReview) {
      return res.status(400).json({ message: "You already reviewed this trainer" });
    }

    const review = await Review.create({ user, trainer, rating, comment });

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get reviews for a trainer
const getReviewsByTrainer = async (req, res) => {
  try {
    const { trainerId } = req.params;
    const reviews = await Review.find({ trainer: trainerId })
      .populate({
        path: "user",
        select: "name email",
      })
      .sort({ createdAt: -1 });

    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createReview,
  getReviewsByTrainer,
};