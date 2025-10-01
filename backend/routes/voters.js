const express = require("express")
const { body, validationResult } = require("express-validator")
const Voter = require("../models/Voter")
const VoteEvent = require("../models/VoteEvent")
const FraudAlert = require("../models/FraudAlert")
const { auth, authorize } = require("../middleware/auth")
const fraudDetection = require("../services/fraudDetection")

const router = express.Router()

// Search voters (Officers and Admins only)
router.get("/search", auth, authorize("officer", "admin"), async (req, res) => {
  try {
    const { epic, name, boothId } = req.query
    const query = {}

    if (epic) query.epic = new RegExp(epic, "i")
    if (name) query.name = new RegExp(name, "i")
    if (boothId) query.boothId = boothId

    // Officers can only search voters in their booth
    if (req.user.role === "officer" && req.user.boothId) {
      query.boothId = req.user.boothId
    }

    const voters = await Voter.find(query).populate("boothId", "name boothNumber").limit(50).sort({ name: 1 })

    res.json(voters)
  } catch (error) {
    console.error("Search voters error:", error)
    res.status(500).json({ message: "Server error" })
  }
})

// Verify voter (Officers only)
router.post(
  "/verify",
  [
    auth,
    authorize("officer"),
    body("epic").notEmpty().trim().toUpperCase(),
    body("biometricData").notEmpty(),
    body("matchScore").isFloat({ min: 0, max: 100 }),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
      }

      const { epic, biometricData, matchScore } = req.body

      // Find voter
      const voter = await Voter.findOne({ epic }).populate("boothId")
      if (!voter) {
        return res.status(404).json({ message: "Voter not found" })
      }

      // Check if voter belongs to officer's booth
      if (voter.boothId._id.toString() !== req.user.boothId.toString()) {
        return res.status(403).json({ message: "Voter not assigned to your booth" })
      }

      // Check if voter already voted
      if (voter.hasVoted) {
        // Create fraud alert for duplicate voting attempt
        await FraudAlert.create({
          type: "duplicate_vote",
          boothId: voter.boothId._id,
          severity: "high",
          score: 90,
          description: `Duplicate voting attempt for EPIC: ${epic}`,
          evidence: {
            epic,
            previousVoteTime: voter.votedAt,
            attemptTime: new Date(),
            officerId: req.user.id,
          },
        })

        return res.status(400).json({ message: "Voter has already voted" })
      }

      // Determine verification result
      let result = "rejected"
      if (matchScore >= 80) {
        result = "verified"
      } else if (matchScore >= 60) {
        result = "suspicious"
      }

      // Get previous vote event for audit chain
      const lastEvent = await VoteEvent.findOne().sort({ timestamp: -1 })

      // Create vote event
      const voteEvent = new VoteEvent({
        epic,
        boothId: voter.boothId._id,
        officerId: req.user.id,
        deviceId: req.user.deviceId,
        matchScore,
        result,
        biometricData,
        previousHash: lastEvent?.auditHash,
      })

      await voteEvent.save()

      // Update voter status if verified
      if (result === "verified") {
        voter.hasVoted = true
        voter.votedAt = new Date()
        await voter.save()
      }

      // Run fraud detection
      await fraudDetection.analyzeVoteEvent(voteEvent, req.io)

      // Emit real-time update
      req.io.to(`booth-${voter.boothId._id}`).emit("vote-verified", {
        epic,
        result,
        matchScore,
        timestamp: voteEvent.timestamp,
      })

      res.json({
        success: true,
        result,
        matchScore,
        voter: {
          epic: voter.epic,
          name: voter.name,
          hasVoted: voter.hasVoted,
        },
      })
    } catch (error) {
      console.error("Verify voter error:", error)
      res.status(500).json({ message: "Server error" })
    }
  },
)

// Get voter details (Officers and Admins only)
router.get("/:epic", auth, authorize("officer", "admin"), async (req, res) => {
  try {
    const { epic } = req.params

    const voter = await Voter.findOne({ epic: epic.toUpperCase() }).populate("boothId", "name boothNumber district")

    if (!voter) {
      return res.status(404).json({ message: "Voter not found" })
    }

    // Officers can only view voters in their booth
    if (req.user.role === "officer" && voter.boothId._id.toString() !== req.user.boothId.toString()) {
      return res.status(403).json({ message: "Access denied" })
    }

    res.json(voter)
  } catch (error) {
    console.error("Get voter error:", error)
    res.status(500).json({ message: "Server error" })
  }
})

module.exports = router
