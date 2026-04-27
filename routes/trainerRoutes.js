const express = require("express");
const {
  createTrainerProfile,
  getAllTrainers,
  getTrainerById,
} = require("../controllers/trainerController");

const router = express.Router();

// Create trainer profile
router.post("/", createTrainerProfile);

// Get all trainers
router.get("/", getAllTrainers);

// Get single trainer by ID
router.get("/:id", getTrainerById);

module.exports = router;