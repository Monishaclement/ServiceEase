import bcrypt from "bcryptjs";
import User from "../models/User.js";

export const getProfile = async (request, response) => {
  try {
    response.json({ success: true, message: "Profile fetched", data: request.user });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not fetch profile", error: error.message });
  }
};

export const updateProfile = async (request, response) => {
  try {
    const { name, phone, address } = request.body;
    const user = await User.findByIdAndUpdate(request.user._id, { name, phone, address }, { new: true, runValidators: true });
    response.json({ success: true, message: "Profile updated", data: user });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not update profile", error: error.message });
  }
};

export const uploadProfileImage = async (request, response) => {
  try {
    if (!request.file) return response.status(400).json({ success: false, message: "Please select an image", error: "No file" });
    const user = await User.findByIdAndUpdate(request.user._id, { profileImage: `/uploads/${request.file.filename}` }, { new: true });
    response.json({ success: true, message: "Profile picture updated", data: user });
  } catch (error) {
    response.status(500).json({ success: false, message: "Image upload failed", error: error.message });
  }
};

export const changePassword = async (request, response) => {
  try {
    const { currentPassword, newPassword } = request.body;
    const user = await User.findById(request.user._id).select("+password");
    if (!(await bcrypt.compare(currentPassword, user.password))) {
      return response.status(400).json({ success: false, message: "Current password is incorrect", error: "Incorrect password" });
    }
    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
    response.json({ success: true, message: "Password changed", data: null });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not change password", error: error.message });
  }
};

export const getAllUsers = async (_request, response) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    response.json({ success: true, message: "Users fetched", data: users });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not fetch users", error: error.message });
  }
};

export const updateUser = async (request, response) => {
  try {
    const user = await User.findByIdAndUpdate(request.params.id, request.body, { new: true, runValidators: true });
    if (!user) return response.status(404).json({ success: false, message: "User not found", error: "Not found" });
    response.json({ success: true, message: "User updated", data: user });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not update user", error: error.message });
  }
};

export const deleteUser = async (request, response) => {
  try {
    const user = await User.findByIdAndDelete(request.params.id);
    if (!user) return response.status(404).json({ success: false, message: "User not found", error: "Not found" });
    response.json({ success: true, message: "User deleted", data: user });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not delete user", error: error.message });
  }
};

