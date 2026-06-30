import leetcodeService from "../services/leetcode/leetcodeService.js";
import leetcodeSummary from "../services/leetcode/leetcodeSummary.js";
import leetcodeScorer from "../services/leetcode/leetcodeScorer.js";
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

    const score = leetcodeScorer(summary);

    const analysis = await leetcodeAnalyzer(summary, score);

    return res.status(200).json({
      success: true,
      score,
      summary,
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