const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    isAdmin: {
      type: Boolean,
      default: false,
    },
    plan: {
      type: String,
      enum: ["free", "starter", "pro", "enterprise"],
      default: "free",
    },
    subscription: {
      status: {
        type: String,
        enum: ["active", "expired", "cancelled", "trial"],
        default: "trial",
      },
      startDate: Date,
      endDate: Date,
      billingCycle: {
        type: String,
        enum: ["monthly", "yearly", null],
        default: null,
      },
      autoRenew: {
        type: Boolean,
        default: false,
      },
      trialEndDate: Date,
    },
    limits: {
      maxProjects: { type: Number, default: 3 },
      maxTeamMembers: { type: Number, default: 1 },
      storageMB: { type: Number, default: 100 },
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.models.User || mongoose.model("User", userSchema);
