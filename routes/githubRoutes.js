import express from "express";
import protect from "../middleware/authMiddleware.js";
import { analyzeGithub } from "../controllers/githubController.js";

const router = express.Router();

router.post("/analyze", protect, analyzeGithub);

export default router;