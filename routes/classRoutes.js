const express = require("express");
const {
  createClass,
  getAllClasses,
  getClassById,
} = require("../controllers/classController");

const router = express.Router();

// Create class
router.post("/", createClass);

// Get all classes
router.get("/", getAllClasses);

// Get single class
router.get("/:id", getClassById);

module.exports = router;