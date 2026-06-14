const mongoose = require("mongoose");

const ratingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },
    projectName: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    feedback: {
      type: String,
      default: "",
      maxlength: 500,
    },
    isPublic: {
      type: Boolean,
      default: true, // Show on testimonials page
    },
    // Store user info at time of rating (in case user changes profile later)
    userSnapshot: {
      name: { type: String, required: true },
      email: { type: String, required: true },
    },
  },
  {
    timestamps: true,
  },
);

// Index for faster queries
ratingSchema.index({ userId: 1, projectId: 1 }, { unique: true }); // One rating per project per user
ratingSchema.index({ rating: -1, createdAt: -1 });

module.exports =
  mongoose.models.Rating || mongoose.model("Rating", ratingSchema);
