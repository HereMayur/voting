const express = require("express")
const Voter = require("../models/Voter")
const VoteEvent = require("../models/VoteEvent")
const FraudAlert = require("../models/FraudAlert")
const Report = require("../models/Report")
const Booth = require("../models/Booth")
const { auth, authorize } = require("../middleware/auth")

const router = express.Router()

// Get real-time statistics
router.get("/realtime", auth, async (req, res) => {
  try {
    const stats = {}

    if (req.user.role === "admin") {
      // Admin gets system-wide stats
      const [totalVoters, totalVoted, totalBooths, activeAlerts, pendingReports] = await Promise.all([
        Voter.countDocuments({ status: "active" }),
        Voter.countDocuments({ hasVoted: true }),
        Booth.countDocuments({ isActive: true }),
        FraudAlert.countDocuments({ status: { $in: ["open", "investigating"] } }),
        Report.countDocuments({ status: { $in: ["submitted", "under_review"] } }),
      ])

      stats.overview = {
        totalVoters,
        totalVoted,
        turnoutPercentage: totalVoters > 0 ? ((totalVoted / totalVoters) * 100).toFixed(2) : 0,
        totalBooths,
        activeAlerts,
        pendingReports,
      }

      // Booth-wise turnout
      const boothTurnout = await Voter.aggregate([
        {
          $group: {
            _id: "$boothId",
            totalVoters: { $sum: 1 },
            votedCount: {
              $sum: { $cond: ["$hasVoted", 1, 0] },
            },
          },
        },
        {
          $lookup: {
            from: "booths",
            localField: "_id",
            foreignField: "_id",
            as: "booth",
          },
        },
        {
          $unwind: "$booth",
        },
        {
          $project: {
            boothName: "$booth.name",
            boothNumber: "$booth.boothNumber",
            totalVoters: 1,
            votedCount: 1,
            turnoutPercentage: {
              $multiply: [{ $divide: ["$votedCount", "$totalVoters"] }, 100],
            },
          },
        },
      ])

      stats.boothTurnout = boothTurnout

      // Recent alerts
      const recentAlerts = await FraudAlert.find()
        .populate("boothId", "name boothNumber")
        .sort({ createdAt: -1 })
        .limit(10)

      stats.recentAlerts = recentAlerts
    } else if (req.user.role === "officer") {
      // Officer gets booth-specific stats
      const boothId = req.user.boothId

      const [boothVoters, boothVoted, boothAlerts] = await Promise.all([
        Voter.countDocuments({ boothId, status: "active" }),
        Voter.countDocuments({ boothId, hasVoted: true }),
        FraudAlert.countDocuments({ boothId, status: { $in: ["open", "investigating"] } }),
      ])

      stats.booth = {
        totalVoters: boothVoters,
        totalVoted: boothVoted,
        turnoutPercentage: boothVoters > 0 ? ((boothVoted / boothVoters) * 100).toFixed(2) : 0,
        activeAlerts: boothAlerts,
      }

      // Recent vote events for this booth
      const recentVotes = await VoteEvent.find({ boothId })
        .sort({ timestamp: -1 })
        .limit(10)
        .select("epic result matchScore timestamp")

      stats.recentVotes = recentVotes
    } else {
      // Public users get limited stats
      const [totalVoters, totalVoted] = await Promise.all([
        Voter.countDocuments({ status: "active" }),
        Voter.countDocuments({ hasVoted: true }),
      ])

      stats.public = {
        totalVoters,
        totalVoted,
        turnoutPercentage: totalVoters > 0 ? ((totalVoted / totalVoters) * 100).toFixed(2) : 0,
      }
    }

    res.json(stats)
  } catch (error) {
    console.error("Get stats error:", error)
    res.status(500).json({ message: "Server error" })
  }
})

// Get hourly turnout data (Admins only)
router.get("/turnout/hourly", auth, authorize("admin"), async (req, res) => {
  try {
    const { date } = req.query
    const targetDate = date ? new Date(date) : new Date()

    // Set to start of day
    const startOfDay = new Date(targetDate)
    startOfDay.setHours(0, 0, 0, 0)

    // Set to end of day
    const endOfDay = new Date(targetDate)
    endOfDay.setHours(23, 59, 59, 999)

    const hourlyData = await VoteEvent.aggregate([
      {
        $match: {
          timestamp: { $gte: startOfDay, $lte: endOfDay },
          result: "verified",
        },
      },
      {
        $group: {
          _id: { $hour: "$timestamp" },
          count: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ])

    // Fill missing hours with 0
    const result = []
    for (let hour = 0; hour < 24; hour++) {
      const data = hourlyData.find((item) => item._id === hour)
      result.push({
        hour,
        count: data ? data.count : 0,
      })
    }

    res.json(result)
  } catch (error) {
    console.error("Get hourly turnout error:", error)
    res.status(500).json({ message: "Server error" })
  }
})

module.exports = router
