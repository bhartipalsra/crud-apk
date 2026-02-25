const mongoose = require("mongoose");

const subCategorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    } 
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate subcategory names under same category
subCategorySchema.index(
  { name: 1, categoryId: 1 },
  { unique: true }
);

// Faster lookups by category
subCategorySchema.index({ categoryId: 1 });

module.exports = mongoose.model("SubCategory", subCategorySchema);
