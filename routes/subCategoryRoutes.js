const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");
const {
  createSubCategory,
  getSubCategories,
  updateSubCategory,
  deleteSubCategory,
} = require("../controllers/subCategoryController");

/**
 * @route   POST /api/subcategories/create
 * @desc    Create a new subcategory
 * @access  Private (Admin)
 */
router.post("/create", protect, admin, createSubCategory);

/**
 * @route   GET /api/subcategories/list
 * @desc    Get all subcategories
 * @access  Private (Authenticated users)
 */
router.get("/list", protect, getSubCategories);

/**
 * @route   PUT /api/subcategories/update/:id
 * @desc    Update subcategory
 * @access  Private (Admin)
 */
router.put("/update/:id", protect, admin, updateSubCategory);

/**
 * @route   DELETE /api/subcategories/delete/:id
 * @desc    Delete subcategory
 * @access  Private (Admin)
 */
router.delete("/delete/:id", protect, admin, deleteSubCategory);

module.exports = router;
