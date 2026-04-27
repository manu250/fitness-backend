const TrainerProfile = require("../models/TrainerProfile");
const User = require("../models/User");

// Create Trainer Profile
const createTrainerProfile = async (req, res) => {
  try {
    const {
      user,
      qualifications,
      expertise,
      specialization,
      bio,
      profileImage,
      introVideo,
      availability,
    } = req.body;

    // Check if user exists
    const existingUser = await User.findById(user);
    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check if user is trainer
    if (existingUser.role !== "trainer") {
      return res.status(400).json({ message: "Only trainers can create trainer profiles" });
    }

    // Check if profile already exists
    const existingProfile = await TrainerProfile.findOne({ user });
    if (existingProfile) {
      return res.status(400).json({ message: "Trainer profile already exists" });
    }

    const trainerProfile = await TrainerProfile.create({
      user,
      qualifications,
      expertise,
      specialization,
      bio,
      profileImage,
      introVideo,
      availability,
    });

    res.status(201).json(trainerProfile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Trainers
const getAllTrainers = async (req, res) => {
  try {
    const trainers = await TrainerProfile.find().populate("user", "name email role");
    res.status(200).json(trainers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Single Trainer by ID
const getTrainerById = async (req, res) => {
  try {
    const trainer = await TrainerProfile.findById(req.params.id).populate(
      "user",
      "name email role"
    );

    if (!trainer) {
      return res.status(404).json({ message: "Trainer profile not found" });
    }

    res.status(200).json(trainer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createTrainerProfile,
  getAllTrainers,
  getTrainerById,
};