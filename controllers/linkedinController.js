import extractLinkedIn from "../services/linkedin/extractLinkedIn.js";
import linkedinSummary from "../services/linkedin/linkedinSummary.js";
import linkedinAnalyzer from "../services/linkedin/linkedinAnalyzer.js";

export const analyzeLinkedIn = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "LinkedIn PDF is required",
      });
    }

    const extractedText = await extractLinkedIn(req.file.path);

    const summary = linkedinSummary(extractedText);
   


    const analysis = await linkedinAnalyzer(summary);

    return res.status(200).json({
      success: true,
      
      extractedText,
      
      analysis,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};