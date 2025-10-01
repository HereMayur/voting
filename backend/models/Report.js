const mongoose = require("mongoose")

const reportSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    boothId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booth",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ["fraud_suspicion", "technical_issue", "misconduct", "other"],
      required: true,
    },
    evidence: [
      {
        type: {
          type: String,
          enum: ["image", "video", "document"],
          required: true,
        },
        filename: {
          type: String,
          required: true,
        },
        path: {
          type: String,
          required: true,
        },
        size: {
          type: Number,
          required: true,
        },
      },
    ],
    status: {
      type: String,
      enum: ["submitted", "under_review", "investigating", "resolved", "dismissed"],
      default: "submitted",
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high", "urgent"],
      default: "medium",
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    response: {
      type: String,
    },
    resolvedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
)

// Index for faster queries
reportSchema.index({ boothId: 1, createdAt: -1 })
reportSchema.index({ status: 1, priority: -1 })

module.exports = mongoose.model("Report", reportSchema)
