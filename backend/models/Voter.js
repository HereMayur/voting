const mongoose = require("mongoose")

const voterSchema = new mongoose.Schema(
  {
    epic: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    dateOfBirth: {
      type: Date,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    boothId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booth",
      required: true,
    },
    biometricHash: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "inactive", "blocked"],
      default: "active",
    },
    hasVoted: {
      type: Boolean,
      default: false,
    },
    votedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
)

// Index for faster searches
voterSchema.index({ epic: 1 })
voterSchema.index({ boothId: 1 })

module.exports = mongoose.model("Voter", voterSchema)
