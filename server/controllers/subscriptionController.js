const User = require("../models/User");

// @desc    Create subscription
// @route   POST /api/subscriptions/create
// @access  Private
const createSubscription = async (req, res) => {
  try {
    const { plan, billingCycle, amount, paymentMethod } = req.body;

    const startDate = new Date();
    const endDate = new Date();

    // Set end date based on billing cycle
    if (billingCycle === "monthly") {
      endDate.setMonth(endDate.getMonth() + 1);
    } else if (billingCycle === "yearly") {
      endDate.setFullYear(endDate.getFullYear() + 1);
    }

    // Add 14-day trial
    const trialEndDate = new Date();
    trialEndDate.setDate(trialEndDate.getDate() + 14);

    const user = await User.findById(req.user._id);

    user.plan = plan;
    user.subscription = {
      status: "active",
      startDate,
      endDate,
      billingCycle,
      autoRenew: true,
      trialEndDate,
    };

    await user.save();

    res.json({
      success: true,
      message: `Successfully subscribed to ${plan} plan`,
      user,
    });
  } catch (error) {
    console.error("Subscription error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Cancel subscription
// @route   POST /api/subscriptions/cancel
// @access  Private
const cancelSubscription = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    user.subscription.status = "cancelled";
    user.subscription.autoRenew = false;

    await user.save();

    res.json({
      success: true,
      message: "Subscription cancelled",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get current subscription
// @route   GET /api/subscriptions/current
// @access  Private
const getCurrentSubscription = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    res.json({
      success: true,
      subscription: {
        plan: user.plan,
        status: user.subscription.status,
        startDate: user.subscription.startDate,
        endDate: user.subscription.endDate,
        billingCycle: user.subscription.billingCycle,
        autoRenew: user.subscription.autoRenew,
        trialEndDate: user.subscription.trialEndDate,
      },
      limits: user.limits,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Admin: Get all users with subscriptions
// @route   GET /api/subscriptions/admin/all
// @access  Private/Admin
const getAllSubscriptions = async (req, res) => {
  try {
    // Check if user is admin
    if (!req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        message: "Admin access required",
      });
    }

    const users = await User.find().select("-password");

    res.json({
      success: true,
      users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Admin: Update user plan
// @route   PUT /api/subscriptions/admin/update/:userId
// @access  Private/Admin
const updateUserPlan = async (req, res) => {
  try {
    if (!req.user.isAdmin) {
      return res.status(403).json({
        success: false,
        message: "Admin access required",
      });
    }

    const { plan, status } = req.body;
    const user = await User.findById(req.params.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.plan = plan;
    if (status) {
      user.subscription.status = status;
    }

    await user.save();

    res.json({
      success: true,
      message: `User plan updated to ${plan}`,
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createSubscription,
  cancelSubscription,
  getCurrentSubscription,
  getAllSubscriptions,
  updateUserPlan,
};
