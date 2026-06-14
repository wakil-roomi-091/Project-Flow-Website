const User = require("../models/User");
const Project = require("../models/Project");
const Rating = require("../models/Rating");

// @desc    Get hero stats for homepage
// @route   GET /api/stats/hero
// @access  Public
const getHeroStats = async (req, res) => {
  try {
    // Get total revenue tracked (sum of all project budgets)
    const revenueResult = await Project.aggregate([
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$budget" }
        }
      }
    ]);
    const totalRevenue = revenueResult[0]?.totalRevenue || 0;

    // Get total active users
    const totalUsers = await User.countDocuments();

    // Get average satisfaction rating
    const ratingResult = await Rating.aggregate([
      {
        $group: {
          _id: null,
          averageRating: { $avg: "$rating" }
        }
      }
    ]);
    const averageRating = ratingResult[0]?.averageRating || 0;
    const satisfactionRate = Math.round(averageRating * 20); // Convert 5-star to percentage

    res.json({
      success: true,
      stats: {
        revenueTracked: totalRevenue,
        activeUsers: totalUsers,
        satisfaction: satisfactionRate
      }
    });
  } catch (error) {
    console.error("Hero stats error:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get customer success metrics
// @route   GET /api/stats/success
// @access  Public
const getCustomerSuccessStats = async (req, res) => {
  try {
    // Get total projects completed
    const completedProjects = await Project.countDocuments({ status: "Completed" });
    
    // Get total projects overall
    const totalProjects = await Project.countDocuments();
    
    // Calculate success rate (faster delivery)
    const successRate = totalProjects > 0 
      ? Math.round((completedProjects / totalProjects) * 100) 
      : 0;

    // Get total hours saved (estimated hours from all projects)
    const hoursResult = await Project.aggregate([
      {
        $group: {
          _id: null,
          totalHours: { $sum: "$estimatedHours" }
        }
      }
    ]);
    const totalHoursSaved = hoursResult[0]?.totalHours || 0;

    // Get total clients served (unique client names across all projects)
    const clientsResult = await Project.aggregate([
      {
        $group: {
          _id: "$clientName"
        }
      },
      {
        $count: "totalClients"
      }
    ]);
    const totalClients = clientsResult[0]?.totalClients || 0;

    // Get total budget managed
    const budgetResult = await Project.aggregate([
      {
        $group: {
          _id: null,
          totalBudget: { $sum: "$budget" }
        }
      }
    ]);
    const totalBudgetManaged = budgetResult[0]?.totalBudget || 0;

    // Get average project completion time (in days)
    const projectsWithDates = await Project.find({
      status: "Completed",
      createdAt: { $exists: true },
      updatedAt: { $exists: true }
    });
    
    let avgCompletionDays = 0;
    if (projectsWithDates.length > 0) {
      const totalDays = projectsWithDates.reduce((sum, project) => {
        const days = Math.ceil((project.updatedAt - project.createdAt) / (1000 * 60 * 60 * 24));
        return sum + (days > 0 ? days : 1);
      }, 0);
      avgCompletionDays = Math.round(totalDays / projectsWithDates.length);
    }

    res.json({
      success: true,
      stats: {
        projectsCompleted: completedProjects,
        hoursSaved: totalHoursSaved,
        clientsServed: totalClients,
        successRate: successRate,
        budgetManaged: totalBudgetManaged,
        avgCompletionDays: avgCompletionDays
      }
    });
  } catch (error) {
    console.error("Customer success stats error:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get dashboard stats for admin
// @route   GET /api/stats/admin
// @access  Private/Admin
const getAdminStats = async (req, res) => {
  try {
    // Total users by plan
    const freeUsers = await User.countDocuments({ plan: "free" });
    const proUsers = await User.countDocuments({ plan: "pro" });
    const enterpriseUsers = await User.countDocuments({ plan: "enterprise" });
    
    // Total projects by status
    const ongoingProjects = await Project.countDocuments({ status: "Ongoing" });
    const completedProjects = await Project.countDocuments({ status: "Completed" });
    const upcomingProjects = await Project.countDocuments({ status: "Upcoming" });
    const onHoldProjects = await Project.countDocuments({ status: "On Hold" });
    
    // Total revenue from all projects
    const revenueResult = await Project.aggregate([
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: "$budget" }
        }
      }
    ]);
    const totalRevenue = revenueResult[0]?.totalRevenue || 0;
    
    // Total ratings average
    const ratingResult = await Rating.aggregate([
      {
        $group: {
          _id: null,
          averageRating: { $avg: "$rating" },
          totalRatings: { $sum: 1 }
        }
      }
    ]);
    const averageRating = ratingResult[0]?.averageRating || 0;
    const totalRatings = ratingResult[0]?.totalRatings || 0;
    
    res.json({
      success: true,
      stats: {
        users: {
          free: freeUsers,
          pro: proUsers,
          enterprise: enterpriseUsers,
          total: freeUsers + proUsers + enterpriseUsers
        },
        projects: {
          ongoing: ongoingProjects,
          completed: completedProjects,
          upcoming: upcomingProjects,
          onHold: onHoldProjects,
          total: ongoingProjects + completedProjects + upcomingProjects + onHoldProjects
        },
        revenue: {
          total: totalRevenue
        },
        ratings: {
          average: averageRating.toFixed(1),
          total: totalRatings
        }
      }
    });
  } catch (error) {
    console.error("Admin stats error:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getHeroStats,
  getCustomerSuccessStats,
  getAdminStats
};