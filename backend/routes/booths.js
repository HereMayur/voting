const express = require("express")
const Booth = require("../models/Booth")
const { auth, authorize } = require("../middleware/auth")

const router = express.Router()

// Get all booths
router.get("/", auth, async (req, res) => {
  try {
    const { district, constituency } = req.query
    const query = { isActive: true }

    if (district) query.district = new RegExp(district, "i")
    if (constituency) query.constituency = new RegExp(constituency, "i")

    const booths = await Booth.find(query).sort({ boothNumber: 1 })
    res.json(booths)
  } catch (error) {
    console.error("Get booths error:", error)
    res.status(500).json({ message: "Server error" })
  }
})

// Get booth details
router.get("/:id", auth, async (req, res) => {
  try {
    const booth = await Booth.findById(req.params.id)
    if (!booth) {
      return res.status(404).json({ message: "Booth not found" })
    }
    res.json(booth)
  } catch (error) {
    console.error("Get booth error:", error)
    res.status(500).json({ message: "Server error" })
  }
})

module.exports = router
