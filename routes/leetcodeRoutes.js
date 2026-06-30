import express from "express";
import protect from "../middleware/authMiddleware.js";
import { analyzeLeetcode } from "../controllers/leetcodeController.js";

const router = express.Router();

router.post("/analyze", protect, analyzeLeetcode);

export default router;