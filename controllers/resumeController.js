// import analyzeResume from "../services/resume/analyzeResume.js";

// export const uploadResume = async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({
//         success: false,
//         message: "Resume PDF is required",
//       });
//     }

//     const { jobDescription } = req.body;

//     if (!jobDescription || jobDescription.trim() === "") {
//       return res.status(400).json({
//         success: false,
//         message: "Job Description is required",
//       });
//     }

//     const analysis = await analyzeResume(
//       req.file.path,
//       jobDescription
//     );

//     return res.status(200).json({
//       success: true,
//       analysis,
//     });
//   } catch (error) {
//     console.error(error);

//     return res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };



// export const analyze = async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({
//         success: false,
//         message: "Resume is required",
//       });
//     }

//     const { jobDescription } = req.body;

//     if (!jobDescription) {
//       return res.status(400).json({
//         success: false,
//         message: "Job Description is required",
//       });
//     }

//     const result = await analyzeResume(
//       req.file.path,
//       jobDescription
//     );

//     res.json({
//       success: true,
//       result,
//     });

//   } catch (err) {
//     console.error(err);

//     res.status(500).json({
//       success: false,
//       message: err.message,
//     });
//   }
// };




import analyzeResume from "../services/resume/analyzeResume.js";

export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Resume PDF is required",
      });
    }

    const { jobDescription } = req.body;

    if (!jobDescription) {
      return res.status(400).json({
        success: false,
        message: "Job Description is required",
      });
    }

    const result = await analyzeResume(
  req.file.path,
  jobDescription
);

return res.status(200).json({
  success: true,
  atsScore: result.atsScore,
  analysis: result.analysis,
});

  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};