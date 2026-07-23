import Booking from "../models/Booking.js";

export const createBooking = async (request, response) => {
  try {
    const booking = await Booking.create({ ...request.body, user: request.user._id });
    const populatedBooking = await booking.populate("service", "title price image");
    response.status(201).json({ success: true, message: "Service booked successfully", data: populatedBooking });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not create booking", error: error.message });
  }
};

export const getMyBookings = async (request, response) => {
  try {
    const bookings = await Booking.find({ user: request.user._id }).populate("service", "title price image providerName").sort({ createdAt: -1 });
    response.json({ success: true, message: "Bookings fetched", data: bookings });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not fetch bookings", error: error.message });
  }
};

export const getBookings = async (_request, response) => {
  try {
    const bookings = await Booking.find().populate("user", "name email").populate("service", "title price").sort({ createdAt: -1 });
    response.json({ success: true, message: "Bookings fetched", data: bookings });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not fetch bookings", error: error.message });
  }
};

export const getBooking = async (request, response) => {
  try {
    const booking = await Booking.findById(request.params.id).populate("user", "name email").populate("service", "title price");
    if (!booking) return response.status(404).json({ success: false, message: "Booking not found", error: "Not found" });
    response.json({ success: true, message: "Booking fetched", data: booking });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not fetch booking", error: error.message });
  }
};

export const updateBooking = async (request, response) => {
  try {
    const booking = await Booking.findByIdAndUpdate(request.params.id, request.body, { new: true, runValidators: true });
    if (!booking) return response.status(404).json({ success: false, message: "Booking not found", error: "Not found" });
    response.json({ success: true, message: "Booking updated", data: booking });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not update booking", error: error.message });
  }
};

export const cancelBooking = async (request, response) => {
  try {
    const booking = await Booking.findOneAndUpdate(
      { _id: request.params.id, user: request.user._id, status: { $in: ["Pending", "Confirmed"] } },
      { status: "Cancelled" },
      { new: true }
    );
    if (!booking) return response.status(400).json({ success: false, message: "Booking cannot be cancelled", error: "Invalid booking or status" });
    response.json({ success: true, message: "Booking cancelled", data: booking });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not cancel booking", error: error.message });
  }
};

export const deleteBooking = async (request, response) => {
  try {
    const booking = await Booking.findByIdAndDelete(request.params.id);
    if (!booking) return response.status(404).json({ success: false, message: "Booking not found", error: "Not found" });
    response.json({ success: true, message: "Booking deleted", data: booking });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not delete booking", error: error.message });
  }
};

