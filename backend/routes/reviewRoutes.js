import express from "express";
import { createReview, deleteReview, getReview, getReviews, updateReview } from "../controllers/reviewController.js";
import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();
router.get("/", getReviews);
router.get("/:id", getReview);
router.post("/", protect, createReview);
router.put("/:id", protect, updateReview);
router.delete("/:id", protect, deleteReview);
export default router;

