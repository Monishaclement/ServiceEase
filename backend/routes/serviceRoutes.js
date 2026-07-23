import express from "express";
import { createService, deleteService, getService, getServices, updateService } from "../controllers/serviceController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
const router = express.Router();
router.get("/", getServices);
router.get("/:id", getService);
router.post("/", protect, adminOnly, upload.single("image"), createService);
router.put("/:id", protect, adminOnly, upload.single("image"), updateService);
router.delete("/:id", protect, adminOnly, deleteService);
export default router;

