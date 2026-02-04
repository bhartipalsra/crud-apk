const SubCategory = require("../models/SubCategory");

exports.createSubCategory = async (req, res) => {


  const sub = await SubCategory.create(req.body);
  res.status(201).json(sub);
};

exports.getSubCategories = async (req, res) => {
  const subs = await SubCategory.find().populate("categoryId", "name");
  res.json(subs);
};

exports.updateSubCategory = async (req, res) => {

  const isSubCategoryExists = await SubCategory.findById(req.params.id);
  if (!isSubCategoryExists) {
    return res.status(404).json({ message: "SubCategory not found" });
  }

  const sub = await SubCategory.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(sub);
};

exports.deleteSubCategory = async (req, res) => {
  await SubCategory.findByIdAndDelete(req.params.id);
  res.json({ message: "SubCategory deleted" });
};

                                                              //Create subcategory
                                                              //Get all subcategories
                                                              //Update subcategory
                                                              //Delete subcategory
