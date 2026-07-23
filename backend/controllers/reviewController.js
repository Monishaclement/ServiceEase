import Review from "../models/Review.js";
import Service from "../models/Service.js";

const updateServiceRating = async (serviceId) => {
  const reviews = await Review.find({ service: serviceId });
  const rating = reviews.length ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : 0;
  await Service.findByIdAndUpdate(serviceId, { rating: Number(rating.toFixed(1)) });
};

export const createReview = async (request, response) => {
  try {
    const review = await Review.create({ ...request.body, user: request.user._id });
    await updateServiceRating(review.service);
    response.status(201).json({ success: true, message: "Review added", data: review });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not add review", error: error.message });
  }
};

export const getReviews = async (request, response) => {
  try {
    const query = request.query.service ? { service: request.query.service } : {};
    const reviews = await Review.find(query).populate("user", "name profileImage").populate("service", "title").sort({ createdAt: -1 });
    response.json({ success: true, message: "Reviews fetched", data: reviews });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not fetch reviews", error: error.message });
  }
};

export const getReview = async (request, response) => {
  try {
    const review = await Review.findById(request.params.id).populate("user", "name").populate("service", "title");
    if (!review) return response.status(404).json({ success: false, message: "Review not found", error: "Not found" });
    response.json({ success: true, message: "Review fetched", data: review });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not fetch review", error: error.message });
  }
};

export const updateReview = async (request, response) => {
  try {
    const query = request.user.role === "admin" ? { _id: request.params.id } : { _id: request.params.id, user: request.user._id };
    const review = await Review.findOneAndUpdate(query, request.body, { new: true, runValidators: true });
    if (!review) return response.status(404).json({ success: false, message: "Review not found", error: "Not found" });
    await updateServiceRating(review.service);
    response.json({ success: true, message: "Review updated", data: review });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not update review", error: error.message });
  }
};

export const deleteReview = async (request, response) => {
  try {
    const query = request.user.role === "admin" ? { _id: request.params.id } : { _id: request.params.id, user: request.user._id };
    const review = await Review.findOneAndDelete(query);
    if (!review) return response.status(404).json({ success: false, message: "Review not found", error: "Not found" });
    await updateServiceRating(review.service);
    response.json({ success: true, message: "Review deleted", data: review });
  } catch (error) {
    response.status(500).json({ success: false, message: "Could not delete review", error: error.message });
  }
};

