import Service from "../models/Service.js";

export const createService = async (request, response) => {
  try {
    const image = request.file ? `/uploads/${request.file.filename}` : request.body.image;
    const service = await Service.create({ ...request.body, image });
    response.status(201).json({ success: true, message: "Service created", data: service });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not create service", error: error.message });
  }
};

export const getServices = async (request, response) => {
  try {
    const query = {};
    if (request.query.search) query.title = { $regex: request.query.search, $options: "i" };
    if (request.query.category) query.category = request.query.category;
    const sort = request.query.sort === "price-high" ? { price: -1 } : request.query.sort === "price-low" ? { price: 1 } : { createdAt: -1 };
    const services = await Service.find(query).populate("category", "name").sort(sort);
    response.json({ success: true, message: "Services fetched", data: services });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not fetch services", error: error.message });
  }
};

export const getService = async (request, response) => {
  try {
    const service = await Service.findById(request.params.id).populate("category", "name");
    if (!service) return response.status(404).json({ success: false, message: "Service not found", error: "Not found" });
    response.json({ success: true, message: "Service fetched", data: service });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not fetch service", error: error.message });
  }
};

export const updateService = async (request, response) => {
  try {
    const values = { ...request.body };
    if (request.file) values.image = `/uploads/${request.file.filename}`;
    const service = await Service.findByIdAndUpdate(request.params.id, values, { new: true, runValidators: true });
    if (!service) return response.status(404).json({ success: false, message: "Service not found", error: "Not found" });
    response.json({ success: true, message: "Service updated", data: service });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not update service", error: error.message });
  }
};

export const deleteService = async (request, response) => {
  try {
    const service = await Service.findByIdAndDelete(request.params.id);
    if (!service) return response.status(404).json({ success: false, message: "Service not found", error: "Not found" });
    response.json({ success: true, message: "Service deleted", data: service });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not delete service", error: error.message });
  }
};

