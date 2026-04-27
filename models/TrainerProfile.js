const mongoose = require("mongoose");

const trainerProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    qualifications: {
      type: String,
      required: true,
    },

    expertise: {
      type: [String],
      required: true,
    },

    specialization: {
      type: String,
      required: true,
    },

    bio: {
      type: String,
      required: true,
    },

    profileImage: {
      type: String,
      default: "",
    },

    introVideo: {
      type: String,
      default: "",
    },

    availability: {
      type: [String],
      default: [],
    },

    rating: {
      type: Number,
      default: 0,
    },

    reviewsCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("TrainerProfile", trainerProfileSchema);