const Rating = require("../models/Rating");
const Project = require("../models/Project");
const User = require("../models/User");
const mongoose = require("mongoose");

// @desc    Create a rating for a project
// @route   POST /api/ratings
// @access  Private
const createRating = async (req, res) => {
  try {
    const { projectId, rating, feedback } = req.body;

    if (!projectId || !rating) {
      return res.status(400).json({
        success: false,
        message: "Project ID and rating are required",
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5",
      });
    }

    // Check if project exists and belongs to user
    const project = await Project.findOne({
      _id: projectId,
      userId: req.user._id,
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    // Check if user already rated this project
    const existingRating = await Rating.findOne({
      userId: req.user._id,
      projectId: projectId,
    });

    if (existingRating) {
      return res.status(400).json({
        success: false,
        message: "You have already rated this project",
      });
    }

    // Get user info for snapshot
    const user = await User.findById(req.user._id).select("-password");

    const newRating = await Rating.create({
      userId: req.user._id,
      projectId: projectId,
      projectName: project.projectName,
      rating: rating,
      feedback: feedback || "",
      userSnapshot: {
        name: user.name,
        email: user.email,
      },
    });

    res.status(201).json({
      success: true,
      message: "Thank you for your feedback!",
      rating: newRating,
    });
  } catch (error) {
    console.error("Create rating error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all public ratings (for testimonials page)
// @route   GET /api/ratings/public
// @access  Public
const getPublicRatings = async (req, res) => {
  try {
    const ratings = await Rating.find({
      isPublic: true,
      feedback: { $ne: "" },
    })
      .sort({ rating: -1, createdAt: -1 })
      .limit(20);

    res.json({
      success: true,
      ratings: ratings,
    });
  } catch (error) {
    console.error("Get public ratings error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get user's ratings
// @route   GET /api/ratings/my-ratings
// @access  Private
const getMyRatings = async (req, res) => {
  try {
    const ratings = await Rating.find({ userId: req.user._id }).sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      ratings: ratings,
    });
  } catch (error) {
    console.error("Get my ratings error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get average rating for a project
// @route   GET /api/ratings/project/:projectId/average
// @access  Private
const getProjectAverageRating = async (req, res) => {
  try {
    const result = await Rating.aggregate([
      {
        $match: {
          projectId: new mongoose.Types.ObjectId(req.params.projectId),
        },
      },
      {
        $group: {
          _id: null,
          averageRating: { $avg: "$rating" },
          count: { $sum: 1 },
        },
      },
    ]);

    res.json({
      success: true,
      averageRating: result[0]?.averageRating || 0,
      totalRatings: result[0]?.count || 0,
    });
  } catch (error) {
    console.error("Get project average rating error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Check if user can rate a project
// @route   GET /api/ratings/can-rate/:projectId
// @access  Private
const canRateProject = async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.projectId,
      userId: req.user._id,
    });

    if (!project) {
      return res.json({
        success: true,
        canRate: false,
        reason: "Project not found",
      });
    }

    const existingRating = await Rating.findOne({
      userId: req.user._id,
      projectId: req.params.projectId,
    });

    if (existingRating) {
      return res.json({
        success: true,
        canRate: false,
        reason: "Already rated",
      });
    }

    res.json({
      success: true,
      canRate: true,
      projectName: project.projectName,
    });
  } catch (error) {
    console.error("Can rate project error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all ratings (admin only - optional)
// @route   GET /api/ratings/all
// @access  Private/Admin
const getAllRatings = async (req, res) => {
  try {
    const ratings = await Rating.find()
      .sort({ createdAt: -1 })
      .populate("userId", "name email");

    res.json({
      success: true,
      ratings: ratings,
    });
  } catch (error) {
    console.error("Get all ratings error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete a rating
// @route   DELETE /api/ratings/:id
// @access  Private
const deleteRating = async (req, res) => {
  try {
    const rating = await Rating.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!rating) {
      return res.status(404).json({
        success: false,
        message: "Rating not found",
      });
    }

    res.json({
      success: true,
      message: "Rating deleted successfully",
    });
  } catch (error) {
    console.error("Delete rating error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createRating,
  getPublicRatings,
  getMyRatings,
  getProjectAverageRating,
  canRateProject,
  getAllRatings,
  deleteRating,
};
