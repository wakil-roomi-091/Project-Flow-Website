const express = require("express");
const router = express.Router();
const {
  getHeroStats,
  getCustomerSuccessStats,
  getAdminStats,
} = require("../controllers/statsController");
const { protect } = require("../middleware/authMiddleware");

// Public routes
router.get("/hero", getHeroStats);
router.get("/success", getCustomerSuccessStats);

// Protected admin route
router.get("/admin", protect, getAdminStats);

module.exports = router;
