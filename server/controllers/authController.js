const User = require("../models/User");
const Project = require("../models/Project");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// Helper function to set limits based on plan
const setLimitsByPlan = (plan) => {
  const limits = {
    free: { maxProjects: 3, maxTeamMembers: 1, storageMB: 100 },
    pro: { maxProjects: 999, maxTeamMembers: 10, storageMB: 5000 },
    enterprise: { maxProjects: 9999, maxTeamMembers: 999, storageMB: 99999 },
  };
  return limits[plan] || limits.free;
};

// Generate JWT
const generateToken = (id, isAdmin = false) => {
  return jwt.sign({ id, isAdmin }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

// @desc    Register user
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: "User already exists with this email",
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user with FREE plan by default
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      plan: "free",
      isAdmin: false,
      limits: setLimitsByPlan("free"),
      subscription: {
        status: "active",
        startDate: new Date(),
        autoRenew: false,
      },
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully! Please login to continue.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        plan: user.plan,
        isAdmin: user.isAdmin,
      },
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Server error during registration",
    });
  }
};

// @desc    Login user
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Compare password using bcrypt
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Check if subscription expired
    let subscriptionStatus = user.subscription?.status || "active";
    if (
      user.subscription?.endDate &&
      new Date(user.subscription.endDate) < new Date()
    ) {
      subscriptionStatus = "expired";
    }

    res.json({
      success: true,
      message: "Login successful! Redirecting to dashboard...",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        plan: user.plan,
        isAdmin: user.isAdmin,
        limits: user.limits,
        subscription: {
          status: subscriptionStatus,
          endDate: user.subscription?.endDate,
        },
      },
      token: generateToken(user._id, user.isAdmin),
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Server error during login",
    });
  }
};

// @desc    Forgot password
const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "No account found with this email",
      });
    }

    res.json({
      success: true,
      message: "Password reset link would be sent to your email",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Reset password
const resetPassword = async (req, res) => {
  try {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Token and new password are required",
      });
    }

    res.json({
      success: true,
      message: "Password reset successful",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update user profile (name, email)
// @route   PUT /api/auth/profile
// @access  Private
const updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body;
    const userId = req.user.id;

    // Check if email is already taken by another user
    if (email) {
      const existingUser = await User.findOne({
        email,
        _id: { $ne: userId },
      });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: "Email already in use",
        });
      }
    }

    // Update user
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { name, email },
      { new: true, runValidators: true },
    ).select("-password");

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Change password
// @route   PUT /api/auth/change-password
// @access  Private
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const userId = req.user.id;

    // Get user with password
    const user = await User.findById(userId);

    // Check current password using bcrypt directly
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Current password is incorrect",
      });
    }

    // Hash new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // Update password
    user.password = hashedPassword;
    await user.save();

    res.status(200).json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    // Get user's project stats
    const projects = await Project.find({ userId: req.user.id });

    const totalProjects = projects.length;
    const completedProjects = projects.filter(
      (p) => p.status === "Completed",
    ).length;

    const ongoingProjects = projects.filter(
      (p) => p.status === "Ongoing",
    ).length;

    const completionRate =
      totalProjects > 0
        ? Math.round((completedProjects / totalProjects) * 100)
        : 0;

    // Calculate total budget
    const totalBudget = projects.reduce(
      (sum, project) => sum + (project.budget || 0),
      0,
    );

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        plan: user.plan,
        isAdmin: user.isAdmin,
        limits: user.limits,
        createdAt: user.createdAt,
      },
      stats: {
        totalProjects,
        completedProjects,
        ongoingProjects,
        completionRate,
        totalBudget,
        memberSince: user.createdAt,
      },
    });
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  forgotPassword,
  resetPassword,
  updateProfile,
  changePassword,
  getProfile,
};
