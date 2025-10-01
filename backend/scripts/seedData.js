const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")
require("dotenv").config()

const User = require("../models/User")
const Booth = require("../models/Booth")
const Voter = require("../models/Voter")

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/voter_monitoring")
    console.log("Connected to MongoDB")

    // Clear existing data
    await User.deleteMany({})
    await Booth.deleteMany({})
    await Voter.deleteMany({})
    console.log("Cleared existing data")

    // Create booths
    const booths = await Booth.insertMany([
      {
        name: "Government Primary School",
        boothNumber: "B001",
        district: "Central Delhi",
        constituency: "New Delhi",
        location: { coordinates: [77.209, 28.6139] },
        address: "Connaught Place, New Delhi",
        capacity: 1200,
      },
      {
        name: "Community Center",
        boothNumber: "B002",
        district: "South Delhi",
        constituency: "South Delhi",
        location: { coordinates: [77.2167, 28.5355] },
        address: "Lajpat Nagar, New Delhi",
        capacity: 1000,
      },
      {
        name: "Municipal Hall",
        boothNumber: "B003",
        district: "North Delhi",
        constituency: "North Delhi",
        location: { coordinates: [77.1025, 28.7041] },
        address: "Rohini, New Delhi",
        capacity: 1500,
      },
    ])
    console.log("Created booths")

    // Create users
    const users = [
      // Admins
      {
        name: "Election Admin",
        email: "admin@election.gov.in",
        password: "admin123",
        role: "admin",
      },
      {
        name: "District Officer",
        email: "district@election.gov.in",
        password: "district123",
        role: "admin",
      },
      // Officers
      {
        name: "Polling Officer 1",
        email: "officer1@election.gov.in",
        password: "officer123",
        role: "officer",
        boothId: booths[0]._id,
        deviceId: "DEVICE001",
      },
      {
        name: "Polling Officer 2",
        email: "officer2@election.gov.in",
        password: "officer123",
        role: "officer",
        boothId: booths[1]._id,
        deviceId: "DEVICE002",
      },
      {
        name: "Polling Officer 3",
        email: "officer3@election.gov.in",
        password: "officer123",
        role: "officer",
        boothId: booths[2]._id,
        deviceId: "DEVICE003",
      },
      // Public users
      {
        name: "John Citizen",
        email: "john@example.com",
        password: "public123",
        role: "public",
      },
    ]

    await User.insertMany(users)
    console.log("Created users")

    // Create sample voters
    const voters = []
    const epicPrefixes = ["ABC", "DEF", "GHI"]

    for (let i = 0; i < 100; i++) {
      const boothIndex = i % 3
      const epicPrefix = epicPrefixes[boothIndex]

      voters.push({
        epic: `${epicPrefix}${String(i + 1).padStart(7, "0")}`,
        name: `Voter ${i + 1}`,
        dateOfBirth: new Date(1970 + (i % 50), i % 12, (i % 28) + 1),
        address: `Address ${i + 1}, Delhi`,
        boothId: booths[boothIndex]._id,
        biometricHash: `biometric_hash_${i + 1}`,
        status: "active",
      })
    }

    await Voter.insertMany(voters)
    console.log("Created voters")

    console.log("\n=== SEED DATA COMPLETE ===")
    console.log("Login credentials:")
    console.log("Admin: admin@election.gov.in / admin123")
    console.log("Officer: officer1@election.gov.in / officer123")
    console.log("Public: john@example.com / public123")

    process.exit(0)
  } catch (error) {
    console.error("Seed error:", error)
    process.exit(1)
  }
}

seedData()
