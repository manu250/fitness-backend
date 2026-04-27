const express = require("express");
const { createReview, getReviewsByTrainer } = require("../controllers/reviewController");

const router = express.Router();

// Create a review
router.post("/", createReview);

// Get reviews by trainer
router.get("/trainer/:trainerId", getReviewsByTrainer);

module.exports = router;