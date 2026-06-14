const express = require("express");
const router = express.Router();
const {
  createRating,
  getPublicRatings,
  getMyRatings,
  getProjectAverageRating,
  canRateProject,
} = require("../controllers/ratingController");
const { protect } = require("../middleware/authMiddleware"); // 👈 FIXED HERE

// Public routes
router.get("/public", getPublicRatings);

// Protected routes (require authentication)
router.use(protect); // 👈 FIXED HERE
router.post("/", createRating);
router.get("/my-ratings", getMyRatings);
router.get("/can-rate/:projectId", canRateProject);
router.get("/project/:projectId/average", getProjectAverageRating);

module.exports = router;
