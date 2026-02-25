const Service = require("../models/service");

/**
 * @desc    Create a new service
 * @route   POST /api/services
 * @access  Private (Admin)
 */
exports.createService = async (req, res) => {
  try {
    const { name, categoryId, subCategoryId, price } = req.body;

    // Validate input
    if (!name || !categoryId) {
      return res.status(400).json({
        message: "Service name and category are required",
      });
    }

    const serviceData = { ...req.body };
    if (req.file) {
      serviceData.image = req.file.path;
    }
    const service = await Service.create(serviceData);

    return res.status(201).json({
      message: "Service created successfully",
      service,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * @desc    Get all services
 * @route   GET /api/services
 * @access  Public
 */
exports.getServices = async (req, res) => {
  try {
    const services = await Service.find()
      // Populate fetches referenced documents similar to SQL JOIN
      .populate("categoryId", "name")
      .populate("subCategoryId", "name")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      count: services.length,
      services,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * @desc    Update a service
 * @route   PUT /api/services/:id
 * @access  Private (Admin)
 */
exports.updateService = async (req, res) => {
  try {
    const { id } = req.params;

    const updateData = { ...req.body };
    if (req.file) {
      updateData.image = req.file.path;
    }

    const service = await Service.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    return res.status(200).json({
      message: "Service updated successfully",
      service,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

/**
 * @desc    Delete a service
 * @route   DELETE /api/services/:id
 * @access  Private (Admin)
 */
exports.deleteService = async (req, res) => {
  try {
    const { id } = req.params;

    const service = await Service.findByIdAndDelete(id, {
      isDeleted: true,
    });

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    return res.status(200).json({
      message: "Service deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
exports.getServices = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const search = req.query.search || "";

  const query = {
    name: { $regex: search, $options: "i" }
  };

  const services = await Service.find(query)
    .populate("subCategoryId", "name")
    .skip((page - 1) * limit)
    .limit(limit);

  const total = await Service.countDocuments(query);

  res.json({
    total,
    page,
    limit,
    data: services
  });
};
