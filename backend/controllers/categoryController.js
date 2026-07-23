import Category from "../models/Category.js";

export const createCategory = async (request, response) => {
  try {
    const image = request.file ? `/uploads/${request.file.filename}` : request.body.image;
    const category = await Category.create({ name: request.body.name, image });
    response.status(201).json({ success: true, message: "Category created", data: category });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not create category", error: error.message });
  }
};

export const getCategories = async (_request, response) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    response.json({ success: true, message: "Categories fetched", data: categories });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not fetch categories", error: error.message });
  }
};

export const getCategory = async (request, response) => {
  try {
    const category = await Category.findById(request.params.id);
    if (!category) return response.status(404).json({ success: false, message: "Category not found", error: "Not found" });
    response.json({ success: true, message: "Category fetched", data: category });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not fetch category", error: error.message });
  }
};

export const updateCategory = async (request, response) => {
  try {
    const values = { name: request.body.name };
    if (request.file) values.image = `/uploads/${request.file.filename}`;
    const category = await Category.findByIdAndUpdate(request.params.id, values, { new: true, runValidators: true });
    if (!category) return response.status(404).json({ success: false, message: "Category not found", error: "Not found" });
    response.json({ success: true, message: "Category updated", data: category });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not update category", error: error.message });
  }
};

export const deleteCategory = async (request, response) => {
  try {
    const category = await Category.findByIdAndDelete(request.params.id);
    if (!category) return response.status(404).json({ success: false, message: "Category not found", error: "Not found" });
    response.json({ success: true, message: "Category deleted", data: category });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not delete category", error: error.message });
  }
};

