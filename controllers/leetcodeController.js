import leetcodeService from "../services/leetcode/leetcodeService.js";
import leetcodeSummary from "../services/leetcode/leetcodeSummary.js";
import leetcodeAnalyzer from "../services/leetcode/leetcodeAnalyzer.js";

export const analyzeLeetcode = async (req, res) => {
  try {
    const { username } = req.body;

    if (!username) {
      return res.status(400).json({
        success: false,
        message: "Username is required",
      });
    }

    const profile = await leetcodeService(username);

    const summary = leetcodeSummary(profile);

    const analysis = await leetcodeAnalyzer(summary);

    return res.status(200).json({
      success: true,
      summary,
      analysis,
    });

  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};