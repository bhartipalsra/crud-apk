const Category = require("../models/category");

exports.createCategory = async (req, res) => {
  try {
    const category = await Category.create(req.body);
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCategories = async (req, res) => {
  res.json(await Category.find());
};

exports.updateCategory = async (req, res) => {
  res.json(
    await Category.findByIdAndUpdate(req.params.id, req.body, { new: true })
  );
};

exports.deleteCategory = async (req, res) => {
  await Category.findByIdAndDelete(req.params.id);
  res.json({ message: "Category deleted" });
};

                                                              //Create category
                                                              //Get all categories
                                                              //Update category
                                                              //Delete category
