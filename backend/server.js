const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const helmet = require("helmet")
const rateLimit = require("express-rate-limit")
const { createServer } = require("http")
const { Server } = require("socket.io")
require("dotenv").config()

const authRoutes = require("./routes/auth_temp")
const voterRoutes = require("./routes/voters")
const boothRoutes = require("./routes/booths")
const alertRoutes = require("./routes/alerts")
const reportRoutes = require("./routes/reports")
const statsRoutes = require("./routes/stats")

const app = express()
const server = createServer(app)
const allowedOrigins = [
  process.env.FRONTEND_URL,
  "http://localhost:8080",
  "http://127.0.0.1:8080",
  "http://localhost:8081",
].filter(Boolean)

const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    methods: ["GET", "POST"],
    credentials: true,
  },
})

// Security middleware
app.use(helmet())
app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true)
      if (allowedOrigins.includes(origin)) return callback(null, true)
      return callback(new Error(`CORS blocked from origin: ${origin}`))
    },
    credentials: true,
  }),
)

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
})
app.use(limiter)

// Body parsing middleware
app.use(express.json({ limit: "10mb" }))
app.use(express.urlencoded({ extended: true }))

// MongoDB connection
const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/voter_monitoring"

mongoose
  .connect(mongoUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => {
    console.error("MongoDB connection error:", err)
    console.log("Starting server without database connection...")
    console.log("To fix this, either:")
    console.log("1. Install MongoDB locally: https://www.mongodb.com/try/download/community")
    console.log("2. Use MongoDB Atlas: https://www.mongodb.com/atlas")
    console.log("3. Set MONGODB_URI environment variable")
  })

// Make io accessible to routes
app.use((req, res, next) => {
  req.io = io
  next()
})

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/voters", voterRoutes)
app.use("/api/booths", boothRoutes)
app.use("/api/alerts", alertRoutes)
app.use("/api/reports", reportRoutes)
app.use("/api/stats", statsRoutes)

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() })
})

// WebSocket connection handling
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id)

  socket.on("join-room", (room) => {
    socket.join(room)
    console.log(`Socket ${socket.id} joined room: ${room}`)
  })

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id)
  })
})

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({
    message: "Something went wrong!",
    error: process.env.NODE_ENV === "development" ? err.message : {},
  })
})

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({ message: "Route not found" })
})

const PORT = process.env.PORT || 3000
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Set a different PORT env var or free the port.`)
  } else {
    console.error('Server error:', err)
  }
  process.exit(1)
})
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
  console.log(`Allowed CORS origins: ${allowedOrigins.join(', ')}`)
})

module.exports = { app, io }
