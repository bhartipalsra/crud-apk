const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const admin = require("../middleware/adminMiddleware");
const {
  createService,
  getServices,
  updateService,
  deleteService,
} = require("../controllers/serviceController");

/**
 * @route   POST /api/services
 * @desc    Create a new service
 * @access  Private (Admin)
 */
router.post("/", protect, admin, upload.single("image"), createService);

/**
 * @route   GET /api/services
 * @desc    Get all services
 * @access  Private (Authenticated users)
 */
router.get("/", protect, getServices);

/**
 * @route   PUT /api/services/:id
 * @desc    Update service
 * @access  Private (Admin)
 */
router.put("/:id", protect, admin, upload.single("image"), updateService);

/**
 * @route   DELETE /api/services/:id
 * @desc    Delete service
 * @access  Private (Admin)
 */
router.delete("/:id", protect, admin, deleteService);

module.exports = router;
