const express = require("express")
const jwt = require("jsonwebtoken")
const { body, validationResult } = require("express-validator")
const { auth } = require("../middleware/auth")

const router = express.Router()

// In-memory user storage (temporary solution)
const users = [
  {
    id: "1",
    name: "Election Admin",
    email: "admin@election.gov.in",
    password: "admin123", // In production, this should be hashed
    role: "admin",
    isActive: true
  },
  {
    id: "2", 
    name: "Polling Officer 1",
    email: "officer1@election.gov.in",
    password: "officer123",
    role: "officer",
    isActive: true
  },
  {
    id: "3",
    name: "John Citizen", 
    email: "john@example.com",
    password: "public123",
    role: "public",
    isActive: true
  }
]

// Login
router.post(
  "/login",
  [body("email").isEmail().normalizeEmail(), body("password").isLength({ min: 6 })],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
      }

      const { email, password } = req.body

      // Find user
      const user = users.find(u => u.email === email)
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" })
      }

      // Check password (simple comparison for demo)
      if (user.password !== password) {
        return res.status(401).json({ message: "Invalid credentials" })
      }

      // Check if user is active
      if (!user.isActive) {
        return res.status(401).json({ message: "Account is deactivated" })
      }

      // Generate JWT
      const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || "fallback_secret", {
        expiresIn: "24h",
      })

      res.json({
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      })
    } catch (error) {
      console.error("Login error:", error)
      res.status(500).json({ message: "Server error" })
    }
  },
)

// Get current user
router.get("/me", auth, async (req, res) => {
  try {
    const user = users.find(u => u.id === req.user.id)
    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }
    
    // Remove password from response
    const { password, ...userWithoutPassword } = user
    res.json(userWithoutPassword)
  } catch (error) {
    console.error("Get user error:", error)
    res.status(500).json({ message: "Server error" })
  }
})

// Logout
router.post("/logout", auth, async (req, res) => {
  try {
    res.json({ message: "Logged out successfully" })
  } catch (error) {
    console.error("Logout error:", error)
    res.status(500).json({ message: "Server error" })
  }
})

module.exports = router
