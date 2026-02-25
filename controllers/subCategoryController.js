const SubCategory = require("../models/subCategory");

/**
 * @desc    Create a new subcategory
 * @route   POST /api/subcategories
 * @access  Private (Admin)
 */
exports.createSubCategory = async (req, res) => {
  try {
    const { name, categoryId } = req.body;

    // Prevent duplicate subcategory under same category (ignore deleted)
    const existingSubCategory = await SubCategory.findOne({
      name,
      categoryId,
      isDeleted: false,
    });

    if (existingSubCategory) {
      return res.status(409).json({
        message: "SubCategory already exists for this category",
      });
    }

    const subCategory = await SubCategory.create({ name, categoryId });

    res.status(201).json({
      message: "SubCategory created successfully",
      subCategory,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * @desc    Get all subcategories (pagination + soft delete)
 * @route   GET /api/subcategories
 * @access  Private
 */
exports.getSubCategories = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const query = { isDeleted: false };

    const subCategories = await SubCategory.find(query)
      .populate("categoryId", "name")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await SubCategory.countDocuments(query);

    res.status(200).json({
      total,
      page,
      limit,
      data: subCategories,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * @desc    Update subcategory
 * @route   PUT /api/subcategories/:id
 * @access  Private (Admin)
 */
exports.updateSubCategory = async (req, res) => {
  try {
    const subCategory = await SubCategory.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      req.body,
      { new: true, runValidators: true }
    );

    if (!subCategory) {
      return res.status(404).json({
        message: "SubCategory not found",
      });
    }

    res.status(200).json({
      message: "SubCategory updated successfully",
      subCategory,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * @desc    Soft delete subcategory
 * @route   DELETE /api/subcategories/:id
 * @access  Private (Admin)
 */
exports.deleteSubCategory = async (req, res) => {
  try {
    const subCategory = await SubCategory.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );

    if (!subCategory) {
      return res.status(404).json({
        message: "SubCategory not found",
      });
    }

    res.status(200).json({
      message: "SubCategory deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
