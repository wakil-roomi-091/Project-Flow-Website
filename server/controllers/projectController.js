const Project = require("../models/Project");
const User = require("../models/User");

// Helper function to get plan limits
const getUserPlanLimits = (plan) => {
  switch (plan) {
    case "free":
      return { maxProjects: 3, maxBudget: 50000, name: "Free" };
    case "pro":
      return { maxProjects: 50, maxBudget: 500000, name: "Pro" };
    case "enterprise":
      return { maxProjects: Infinity, maxBudget: Infinity, name: "Enterprise" };
    default:
      return { maxProjects: 3, maxBudget: 50000, name: "Free" };
  }
};

// @desc    Get all projects for user
const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ userId: req.user.id }).sort({
      createdAt: -1,
    });
    res.json({ success: true, projects });
  } catch (error) {
    res.status(500).json({ message: error.message, success: false });
  }
};

// @desc    Get single project
const getProjectById = async (req, res) => {
  try {
    const project = await Project.findOne({
      _id: req.params.id,
      userId: req.user.id,
    });
    if (!project) {
      return res
        .status(404)
        .json({ message: "Project not found", success: false });
    }
    res.json({ success: true, project });
  } catch (error) {
    res.status(500).json({ message: error.message, success: false });
  }
};

// @desc    Create project (WITH PLAN LIMIT CHECK)
const createProject = async (req, res) => {
  try {
    // Get user with their plan
    const user = await User.findById(req.user.id);

    if (!user) {
      return res
        .status(404)
        .json({ message: "User not found", success: false });
    }

    // Get plan limits
    const limits = getUserPlanLimits(user.plan);

    // Count existing projects
    const projectCount = await Project.countDocuments({ userId: req.user.id });

    // Check if user has reached project limit
    if (projectCount >= limits.maxProjects) {
      return res.status(403).json({
        success: false,
        message: `You have reached the limit of ${limits.maxProjects} projects on your ${limits.name} plan. Please upgrade to create more projects.`,
        limitReached: true,
        currentPlan: user.plan,
        currentPlanName: limits.name,
        maxProjects: limits.maxProjects,
        currentProjectCount: projectCount,
      });
    }

    const {
      projectName,
      description,
      clientName,
      category,
      startDate,
      deadline,
      estimatedHours,
      status,
      priority,
      progress,
      budget,
      amountReceived,
      notes,
    } = req.body;

    const amountRemaining = budget - amountReceived;

    const project = await Project.create({
      userId: req.user.id,
      projectName,
      description,
      clientName,
      category,
      startDate,
      deadline,
      estimatedHours,
      status,
      priority,
      progress,
      budget,
      amountReceived,
      amountRemaining,
      notes,
    });

    res.status(201).json({
      success: true,
      message: "Project created successfully",
      project,
    });
  } catch (error) {
    console.error("Create project error:", error);
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

// @desc    Update project
const updateProject = async (req, res) => {
  try {
    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true, runValidators: true },
    );
    if (!project) {
      return res
        .status(404)
        .json({ message: "Project not found", success: false });
    }
    res.json({ success: true, project });
  } catch (error) {
    res.status(500).json({ message: error.message, success: false });
  }
};

// @desc    Delete project
const deleteProject = async (req, res) => {
  try {
    const project = await Project.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });
    if (!project) {
      return res
        .status(404)
        .json({ message: "Project not found", success: false });
    }
    res.json({ success: true, message: "Project deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message, success: false });
  }
};

// Helper function to get weekly activity (REAL data from database)
const getWeeklyActivity = async (userId) => {
  const today = new Date();
  const weeklyActivity = [];

  // Get last 7 days (excluding today, showing previous 7 full days)
  for (let i = 6; i >= 0; i--) {
    const startDate = new Date(today);
    startDate.setDate(today.getDate() - i);
    startDate.setHours(0, 0, 0, 0);

    const endDate = new Date(startDate);
    endDate.setDate(startDate.getDate() + 1);

    const count = await Project.countDocuments({
      userId: userId,
      createdAt: {
        $gte: startDate,
        $lt: endDate,
      },
    });

    const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const formattedDate = `${startDate.getMonth() + 1}/${startDate.getDate()}`;

    weeklyActivity.push({
      day: dayNames[startDate.getDay()],
      fullDate: formattedDate,
      count: count,
    });
  }

  return weeklyActivity;
};

// @desc    Get dashboard stats (with weekly activity)
const getStats = async (req, res) => {
  try {
    const projects = await Project.find({ userId: req.user.id });

    const totalProjects = projects.length;
    const ongoingProjects = projects.filter(
      (p) => p.status === "Ongoing",
    ).length;
    const completedProjects = projects.filter(
      (p) => p.status === "Completed",
    ).length;

    const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0);
    const totalReceived = projects.reduce(
      (sum, p) => sum + p.amountReceived,
      0,
    );

    const upcomingDeadlines = projects
      .filter(
        (p) => p.status !== "Completed" && new Date(p.deadline) > new Date(),
      )
      .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
      .slice(0, 5);

    const recentProjects = projects.slice(0, 5);

    // Get REAL weekly activity data
    const weeklyActivity = await getWeeklyActivity(req.user.id);

    res.json({
      success: true,
      stats: {
        totalProjects,
        ongoingProjects,
        completedProjects,
        totalBudget,
        totalReceived,
      },
      upcomingDeadlines,
      recentProjects,
      weeklyActivity,
    });
  } catch (error) {
    res.status(500).json({ message: error.message, success: false });
  }
};

module.exports = {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  getStats,
};
