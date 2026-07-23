import express from "express";
import { cancelBooking, createBooking, deleteBooking, getBooking, getBookings, getMyBookings, updateBooking } from "../controllers/bookingController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";
const router = express.Router();
router.post("/", protect, createBooking);
router.get("/my-bookings", protect, getMyBookings);
router.get("/", protect, adminOnly, getBookings);
router.get("/:id", protect, getBooking);
router.put("/:id/cancel", protect, cancelBooking);
router.put("/:id", protect, adminOnly, updateBooking);
router.delete("/:id", protect, adminOnly, deleteBooking);
export default router;

