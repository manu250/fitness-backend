const FitnessClass = require("../models/FitnessClass");
const TrainerProfile = require("../models/TrainerProfile");

// Create Fitness Class
const createClass = async (req, res) => {
  try {
    const {
      title,
      classType,
      duration,
      date,
      time,
      trainer,
      availableSlots,
      price,
      description,
    } = req.body;

    // Check if trainer exists
    const trainerExists = await TrainerProfile.findById(trainer);
    if (!trainerExists) {
      return res.status(404).json({ message: "Trainer profile not found" });
    }

    const newClass = await FitnessClass.create({
      title,
      classType,
      duration,
      date,
      time,
      trainer,
      availableSlots,
      price,
      description,
    });

    res.status(201).json(newClass);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Classes
const getAllClasses = async (req, res) => {
  try {
    const { classType, duration, time } = req.query;

    let filter = {};

    if (classType) {
      filter.classType = classType;
    }

    if (duration) {
      filter.duration = Number(duration);
    }

    if (time) {
      filter.time = time;
    }

    const classes = await FitnessClass.find(filter).populate({
      path: "trainer",
      populate: {
        path: "user",
        select: "name email",
      },
    });

    res.status(200).json(classes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Single Class by ID
const getClassById = async (req, res) => {
  try {
    const fitnessClass = await FitnessClass.findById(req.params.id).populate({
      path: "trainer",
      populate: {
        path: "user",
        select: "name email",
      },
    });

    if (!fitnessClass) {
      return res.status(404).json({ message: "Class not found" });
    }

    res.status(200).json(fitnessClass);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createClass,
  getAllClasses,
  getClassById,
};