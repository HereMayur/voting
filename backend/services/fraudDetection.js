const FraudAlert = require("../models/FraudAlert")
const VoteEvent = require("../models/VoteEvent")
const Voter = require("../models/Voter")

class FraudDetectionService {
  async analyzeVoteEvent(voteEvent, io) {
    try {
      // Run multiple fraud detection checks
      await Promise.all([
        this.checkDuplicateVoting(voteEvent, io),
        this.checkUnusualTurnout(voteEvent, io),
        this.checkDeviceMisuse(voteEvent, io),
        this.checkBiometricAnomalies(voteEvent, io),
        this.checkTimeAnomalies(voteEvent, io),
      ])
    } catch (error) {
      console.error("Fraud detection error:", error)
    }
  }

  async checkDuplicateVoting(voteEvent, io) {
    // Check if this EPIC has already voted
    const existingVote = await VoteEvent.findOne({
      epic: voteEvent.epic,
      result: "verified",
      _id: { $ne: voteEvent._id },
    })

    if (existingVote) {
      const alert = await FraudAlert.create({
        type: "duplicate_vote",
        boothId: voteEvent.boothId,
        severity: "critical",
        score: 95,
        description: `Duplicate voting detected for EPIC: ${voteEvent.epic}`,
        evidence: {
          currentVote: voteEvent._id,
          previousVote: existingVote._id,
          timeDifference: voteEvent.timestamp - existingVote.timestamp,
        },
      })

      io.to("admin").emit("fraud-alert", alert)
    }
  }

  async checkUnusualTurnout(voteEvent, io) {
    // Check for unusual voting patterns in the last hour
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000)

    const recentVotes = await VoteEvent.countDocuments({
      boothId: voteEvent.boothId,
      timestamp: { $gte: oneHourAgo },
      result: "verified",
    })

    // Alert if more than 100 votes in an hour (adjust threshold as needed)
    if (recentVotes > 100) {
      const alert = await FraudAlert.create({
        type: "unusual_turnout",
        boothId: voteEvent.boothId,
        severity: "high",
        score: 80,
        description: `Unusual high turnout: ${recentVotes} votes in the last hour`,
        evidence: {
          votesInLastHour: recentVotes,
          threshold: 100,
          timeWindow: "1 hour",
        },
      })

      io.to("admin").emit("fraud-alert", alert)
    }
  }

  async checkDeviceMisuse(voteEvent, io) {
    // Check if device is being used by multiple officers
    const deviceVotes = await VoteEvent.find({
      deviceId: voteEvent.deviceId,
      timestamp: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
    }).distinct("officerId")

    if (deviceVotes.length > 1) {
      const alert = await FraudAlert.create({
        type: "device_misuse",
        boothId: voteEvent.boothId,
        severity: "medium",
        score: 70,
        description: `Device ${voteEvent.deviceId} used by multiple officers`,
        evidence: {
          deviceId: voteEvent.deviceId,
          officerIds: deviceVotes,
          timeWindow: "24 hours",
        },
      })

      io.to("admin").emit("fraud-alert", alert)
    }
  }

  async checkBiometricAnomalies(voteEvent, io) {
    // Check for suspiciously low match scores that were still verified
    if (voteEvent.result === "verified" && voteEvent.matchScore < 85) {
      const alert = await FraudAlert.create({
        type: "biometric_mismatch",
        boothId: voteEvent.boothId,
        severity: "medium",
        score: 60,
        description: `Low biometric match score (${voteEvent.matchScore}%) but still verified`,
        evidence: {
          epic: voteEvent.epic,
          matchScore: voteEvent.matchScore,
          threshold: 85,
          officerId: voteEvent.officerId,
        },
      })

      io.to("admin").emit("fraud-alert", alert)
    }
  }

  async checkTimeAnomalies(voteEvent, io) {
    // Check for votes outside normal hours (6 AM - 6 PM)
    const hour = voteEvent.timestamp.getHours()

    if (hour < 6 || hour > 18) {
      const alert = await FraudAlert.create({
        type: "time_anomaly",
        boothId: voteEvent.boothId,
        severity: "high",
        score: 85,
        description: `Vote recorded outside normal hours: ${hour}:00`,
        evidence: {
          epic: voteEvent.epic,
          timestamp: voteEvent.timestamp,
          hour: hour,
          normalHours: "6 AM - 6 PM",
        },
      })

      io.to("admin").emit("fraud-alert", alert)
    }
  }

  // Machine learning-based anomaly detection (placeholder for future implementation)
  async runMLAnalysis(voteEvent, io) {
    // This would integrate with a machine learning model
    // For now, it's a placeholder that could be expanded with:
    // - Isolation Forest for anomaly detection
    // - XGBoost classifier for fraud prediction
    // - Pattern recognition algorithms

    console.log("ML analysis placeholder for vote event:", voteEvent._id)
  }
}

module.exports = new FraudDetectionService()
