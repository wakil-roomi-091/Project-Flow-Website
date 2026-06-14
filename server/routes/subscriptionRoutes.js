const express = require("express");
const router = express.Router();
const {
  createSubscription,
  cancelSubscription,
  getCurrentSubscription,
  getAllSubscriptions,
  updateUserPlan,
} = require("../controllers/subscriptionController");
const { protect } = require("../middleware/authMiddleware");

// Protected routes
router.use(protect);

router.post("/create", createSubscription);
router.post("/cancel", cancelSubscription);
router.get("/current", getCurrentSubscription);

// Admin routes
router.get("/admin/all", getAllSubscriptions);
router.put("/admin/update/:userId", updateUserPlan);

module.exports = router;
