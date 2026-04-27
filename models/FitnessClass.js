const mongoose = require("mongoose");

const fitnessClassSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    classType: {
      type: String,
      required: true,
      enum: ["Yoga", "Strength Training", "Cardio", "HIIT", "Zumba", "Pilates"],
    },

    duration: {
      type: Number,
      required: true,
    },

    date: {
      type: String,
      required: true,
    },

    time: {
      type: String,
      required: true,
    },

    trainer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "TrainerProfile",
      required: true,
    },

    availableSlots: {
      type: Number,
      required: true,
      default: 10,
    },

    price: {
      type: Number,
      required: true,
      default: 0,
    },

    description: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("FitnessClass", fitnessClassSchema);