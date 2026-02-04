const Service = require("../models/service");

exports.createService = async (req, res) => {
  const service = await Service.create(req.body);
  res.status(201).json(service);
};

exports.getServices = async (req, res) => {
  const services = await Service.find()
    .populate("categoryId", "name")                     //Populate is used to fetch related data
                                                       //  in a single query, similar to joins.
    .populate("subCategoryId", "name");

  res.json(services);
};

exports.updateService = async (req, res) => {
  const service = await Service.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(service);
};

exports.deleteService = async (req, res) => {
  await Service.findByIdAndDelete(req.params.id);
  res.json({ message: "Service deleted" });
};

                                                              //Create service
                                                              //Get all services
                                                              //Update service
                                                              //Delete service
  