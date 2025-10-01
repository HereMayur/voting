const mongoose = require("mongoose")

const fraudAlertSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["duplicate_vote", "unusual_turnout", "device_misuse", "biometric_mismatch", "time_anomaly"],
      required: true,
    },
    boothId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booth",
      required: true,
    },
    severity: {
      type: String,
      enum: ["low", "medium", "high", "critical"],
      required: true,
    },
    score: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    description: {
      type: String,
      required: true,
    },
    evidence: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    status: {
      type: String,
      enum: ["open", "investigating", "resolved", "false_positive"],
      default: "open",
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    resolvedAt: {
      type: Date,
    },
    resolution: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
)

// Index for faster queries
fraudAlertSchema.index({ boothId: 1, createdAt: -1 })
fraudAlertSchema.index({ status: 1, severity: -1 })

module.exports = mongoose.model("FraudAlert", fraudAlertSchema)
