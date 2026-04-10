import express from "express";
import {
  createClip,
  getClips,
  deleteClip,
  searchClips,
  shareClip,
  getSharedClip,
} from "../controllers/clipController.js";
import protect from "../middleware/auth.js";

const router = express.Router();

// protected routes
router.post("/", protect, createClip);
router.get("/", protect, getClips);
router.delete("/:id", protect, deleteClip);
router.get("/search", protect, searchClips);
router.patch("/:id/share", protect, shareClip);

// public route
router.get("/shared/:shareId", getSharedClip);

export default router;
