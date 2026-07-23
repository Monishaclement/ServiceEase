import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (request, response, next) => {
  try {
    const authorization = request.headers.authorization;
    if (!authorization || !authorization.startsWith("Bearer ")) {
      return response.status(401).json({ success: false, message: "Please login first", error: "Token not found" });
    }

    const token = authorization.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) {
      return response.status(401).json({ success: false, message: "User not found", error: "Invalid token" });
    }

    request.user = user;
    next();
  } catch (error) {
    response.status(401).json({ success: false, message: "Authentication failed", error: error.message });
  }
};

export const adminOnly = (request, response, next) => {
  if (request.user.role !== "admin") {
    return response.status(403).json({ success: false, message: "Admin access required", error: "Forbidden" });
  }
  next();
};

