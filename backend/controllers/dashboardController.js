import User from "../models/User.js";
import Service from "../models/Service.js";
import Booking from "../models/Booking.js";
import Review from "../models/Review.js";

export const getDashboardStats = async (_request, response) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalServices = await Service.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const totalReviews = await Review.countDocuments();
    response.json({ success: true, message: "Dashboard statistics fetched", data: { totalUsers, totalServices, totalBookings, totalReviews } });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not fetch dashboard", error: error.message });
  }
};

