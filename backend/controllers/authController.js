import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const createToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

export const register = async (request, response) => {
  try {
    const { name, email, password, phone } = request.body;
    if (!name || !email || !password) {
      return response.status(400).json({ success: false, message: "Name, email and password are required", error: "Missing fields" });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return response.status(400).json({ success: false, message: "Email already registered", error: "Duplicate email" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword, phone });
    // Never send even a hashed password back to the browser.
    user.password = undefined;
    response.status(201).json({ success: true, message: "Registration successful", data: { token: createToken(user._id), user } });
  } catch (error) {
    response.status(500).json({ success: false, message: "Registration failed", error: error.message });
  }
};

export const login = async (request, response) => {
  try {
    const { email, password } = request.body;
    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return response.status(401).json({ success: false, message: "Invalid email or password", error: "Invalid credentials" });
    }
    user.password = undefined;
    response.json({ success: true, message: "Login successful", data: { token: createToken(user._id), user } });
  } catch (error) {
    response.status(500).json({ success: false, message: "Login failed", error: error.message });
  }
};

export const logout = async (_request, response) => {
  try {
    response.json({ success: true, message: "Logout successful", data: null });
  } catch (error) {
    response.status(500).json({ success: false, message: "Logout failed", error: error.message });
  }
};
