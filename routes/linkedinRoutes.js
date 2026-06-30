import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import protect from "../middleware/authMiddleware.js";
import { analyzeLinkedIn } from "../controllers/linkedinController.js";

const router = express.Router();

router.post(
  "/analyze",
  protect,
  upload.single("linkedinPdf"),
  analyzeLinkedIn
);

export default router;