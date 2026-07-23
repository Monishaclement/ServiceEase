import express from "express";
import { changePassword, deleteUser, getAllUsers, getProfile, updateProfile, updateUser, uploadProfileImage } from "../controllers/userController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
const router = express.Router();
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.put("/profile/image", protect, upload.single("image"), uploadProfileImage);
router.put("/change-password", protect, changePassword);
router.get("/", protect, adminOnly, getAllUsers);
router.put("/:id", protect, adminOnly, updateUser);
router.delete("/:id", protect, adminOnly, deleteUser);
export default router;

