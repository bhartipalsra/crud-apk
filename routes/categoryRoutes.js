const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const admin = require("../middleware/adminMiddleware");
const validate = require("../middleware/validateRequest");
const { categoryValidation } = require("../validators/categoryValidator");

const {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryController");

/**
 * @route   POST /api/categories
 * @desc    Create a new category
 * @access  Private (Admin)
 */
router.post(
  "/",
  protect,
  admin,
  upload.single("image"),
  categoryValidation,
  validate,
  createCategory
);


/**
 * @route   GET /api/categories
 * @desc    Get all categories
 * @access  Private (Authenticated users)
 */
router.get("/", protect, getCategories);

/**
 * @route   PUT /api/categories/:id
 * @desc    Update category
 * @access  Private (Admin)
 */
router.put("/:id", protect, admin, upload.single("image"), updateCategory);

/**
 * @route   DELETE /api/categories/:id
 * @desc    Delete category
 * @access  Private (Admin)
 */
router.delete("/:id", protect, admin, deleteCategory);


module.exports = router;
