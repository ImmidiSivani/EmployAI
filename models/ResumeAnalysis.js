import mongoose from "mongoose";

const resumeAnalysisSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    resumeFile: String,

    jdFile: String,

    resumeText: String,

    jdText: String,

    result: {
      resumeMatchScore: Number,

      atsScore: Number,

      missingSkills: [String],

      missingKeywords: [String],

      missingResponsibilities: [String],

      strengths: [String],

      weaknesses: [String],

      recommendations: [String],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("ResumeAnalysis", resumeAnalysisSchema);