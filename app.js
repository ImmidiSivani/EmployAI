import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import resumeRoutes from "./routes/resumeRoutes.js";
import githubRoutes from "./routes/githubRoutes.js";
import linkedinRoutes from "./routes/linkedinRoutes.js";



import leetcodeRoutes from "./routes/leetcodeRoutes.js";





const app = express();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/github", githubRoutes);
app.use("/api/linkedin", linkedinRoutes);
app.use("/api/leetcode", leetcodeRoutes);


// app.get("/", (req, res) => {
//   res.json({
//     success: true,
//     message: "CareerIQ API Running"
//   });
// });

export default app;