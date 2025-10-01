const mongoose = require("mongoose")
const crypto = require("crypto")

const voteEventSchema = new mongoose.Schema(
  {
    epic: {
      type: String,
      required: true,
      uppercase: true,
    },
    boothId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Booth",
      required: true,
    },
    officerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    deviceId: {
      type: String,
      required: true,
    },
    matchScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    result: {
      type: String,
      enum: ["verified", "rejected", "suspicious"],
      required: true,
    },
    biometricData: {
      type: String, // Encrypted biometric template
      required: true,
    },
    auditHash: {
      type: String,
      required: true,
    },
    previousHash: {
      type: String,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
)

// Generate audit hash before saving
voteEventSchema.pre("save", function (next) {
  const data = `${this.epic}${this.boothId}${this.officerId}${this.timestamp}${this.previousHash || ""}`
  this.auditHash = crypto.createHash("sha256").update(data).digest("hex")
  next()
})

// Index for faster queries
voteEventSchema.index({ boothId: 1, timestamp: -1 })
voteEventSchema.index({ epic: 1 })

module.exports = mongoose.model("VoteEvent", voteEventSchema)
