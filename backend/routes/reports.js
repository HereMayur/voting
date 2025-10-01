const express = require("express")
const multer = require("multer")
const path = require("path")
const { body, validationResult } = require("express-validator")
const Report = require("../models/Report")
const { auth, authorize } = require("../middleware/auth")

const router = express.Router()

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/reports/")
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9)
    cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname))
  },
})

const upload = multer({
  storage,
  limits: {
    fileSize: Number.parseInt(process.env.MAX_FILE_SIZE) || 10485760, // 10MB
    files: 5,
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx|mp4|avi|mov/
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase())
    const mimetype = allowedTypes.test(file.mimetype)

    if (mimetype && extname) {
      return cb(null, true)
    } else {
      cb(new Error("Invalid file type"))
    }
  },
})

// Submit report (Public users)
router.post(
  "/",
  [
    auth,
    authorize("public"),
    upload.array("evidence", 5),
    body("title").notEmpty().trim().isLength({ max: 200 }),
    body("description").notEmpty().trim().isLength({ max: 2000 }),
    body("category").isIn(["fraud_suspicion", "technical_issue", "misconduct", "other"]),
    body("boothId").isMongoId(),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req)
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
      }

      const { title, description, category, boothId } = req.body
      const evidence = []

      // Process uploaded files
      if (req.files && req.files.length > 0) {
        req.files.forEach((file) => {
          evidence.push({
            type: file.mimetype.startsWith("image/")
              ? "image"
              : file.mimetype.startsWith("video/")
                ? "video"
                : "document",
            filename: file.originalname,
            path: file.path,
            size: file.size,
          })
        })
      }

      const report = new Report({
        userId: req.user.id,
        boothId,
        title,
        description,
        category,
        evidence,
        status: "submitted",
      })

      await report.save()
      await report.populate("boothId", "name boothNumber district")

      // Emit real-time notification to admins
      req.io.to("admin").emit("new-report", {
        id: report._id,
        title: report.title,
        category: report.category,
        boothName: report.boothId.name,
        submittedAt: report.createdAt,
      })

      res.status(201).json({
        message: "Report submitted successfully",
        reportId: report._id,
      })
    } catch (error) {
      console.error("Submit report error:", error)
      res.status(500).json({ message: "Server error" })
    }
  },
)

// Get reports (Admins can see all, Public users see only their own)
router.get("/", auth, async (req, res) => {
  try {
    const { status, category, boothId, page = 1, limit = 20 } = req.query
    const query = {}

    if (status) query.status = status
    if (category) query.category = category
    if (boothId) query.boothId = boothId

    // Public users can only see their own reports
    if (req.user.role === "public") {
      query.userId = req.user.id
    }

    const reports = await Report.find(query)
      .populate("userId", "name email")
      .populate("boothId", "name boothNumber district")
      .populate("assignedTo", "name email")
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit)

    const total = await Report.countDocuments(query)

    res.json({
      reports,
      pagination: {
        page: Number.parseInt(page),
        limit: Number.parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error("Get reports error:", error)
    res.status(500).json({ message: "Server error" })
  }
})

// Update report status (Admins only)
router.put("/:id", auth, authorize("admin"), async (req, res) => {
  try {
    const { id } = req.params
    const { status, priority, assignedTo, response } = req.body

    const updateData = {}
    if (status) updateData.status = status
    if (priority) updateData.priority = priority
    if (assignedTo) updateData.assignedTo = assignedTo
    if (response) updateData.response = response

    if (status === "resolved") {
      updateData.resolvedAt = new Date()
    }

    const report = await Report.findByIdAndUpdate(id, updateData, { new: true })
      .populate("userId", "name email")
      .populate("boothId", "name boothNumber district")

    if (!report) {
      return res.status(404).json({ message: "Report not found" })
    }

    // Emit real-time update
    req.io.to("admin").emit("report-updated", report)

    res.json(report)
  } catch (error) {
    console.error("Update report error:", error)
    res.status(500).json({ message: "Server error" })
  }
})

module.exports = router
