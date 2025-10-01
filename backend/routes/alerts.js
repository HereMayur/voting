const express = require("express")
const FraudAlert = require("../models/FraudAlert")
const { auth, authorize } = require("../middleware/auth")

const router = express.Router()

// Get fraud alerts (Admins only)
router.get("/", auth, authorize("admin"), async (req, res) => {
  try {
    const { status, severity, boothId, page = 1, limit = 20 } = req.query
    const query = {}

    if (status) query.status = status
    if (severity) query.severity = severity
    if (boothId) query.boothId = boothId

    const alerts = await FraudAlert.find(query)
      .populate("boothId", "name boothNumber district")
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)

    const total = await FraudAlert.countDocuments(query)

    res.json({
      alerts,
      pagination: {
        page: Number.parseInt(page),
        limit: Number.parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error("Get alerts error:", error)
    res.status(500).json({ message: "Server error" })
  }
})

// Update alert status (Admins only)
router.put("/:id", auth, authorize("admin"), async (req, res) => {
  try {
    const { id } = req.params
    const { status, resolution, assignedTo } = req.body

    const updateData = {}
    if (status) updateData.status = status
    if (resolution) updateData.resolution = resolution
    if (assignedTo) updateData.assignedTo = assignedTo

    if (status === "resolved") {
      updateData.resolvedAt = new Date()
    }

    const alert = await FraudAlert.findByIdAndUpdate(id, updateData, { new: true }).populate(
      "boothId",
      "name boothNumber district",
    )

    if (!alert) {
      return res.status(404).json({ message: "Alert not found" })
    }

    // Emit real-time update
    req.io.to("admin").emit("alert-updated", alert)

    res.json(alert)
  } catch (error) {
    console.error("Update alert error:", error)
    res.status(500).json({ message: "Server error" })
  }
})

// Get alert statistics (Admins only)
router.get("/stats/summary", auth, authorize("admin"), async (req, res) => {
  try {
    const stats = await FraudAlert.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
    ])

    const severityStats = await FraudAlert.aggregate([
      {
        $group: {
          _id: "$severity",
          count: { $sum: 1 },
        },
      },
    ])

    const typeStats = await FraudAlert.aggregate([
      {
        $group: {
          _id: "$type",
          count: { $sum: 1 },
        },
      },
    ])

    res.json({
      byStatus: stats,
      bySeverity: severityStats,
      byType: typeStats,
    })
  } catch (error) {
    console.error("Get alert stats error:", error)
    res.status(500).json({ message: "Server error" })
  }
})

module.exports = router
