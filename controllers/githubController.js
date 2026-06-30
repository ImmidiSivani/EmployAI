import extractUsername from "../services/github/extractUsername.js";
import githubService from "../services/github/githubService.js";
import githubSummary from "../services/github/githubSummary.js";
import githubAnalyzer from "../services/github/githubAnalyzer.js";

export const analyzeGithub = async (req, res) => {
  try {
    const { githubUrl } = req.body;

    if (!githubUrl) {
      return res.status(400).json({
        success: false,
        message: "GitHub URL is required",
      });
    }

    const username = extractUsername(githubUrl);

    const githubData = await githubService(username);

    const summary = githubSummary(
      githubData.profile,
      githubData.repositories
    );

    const analysis = await githubAnalyzer(summary);

    return res.status(200).json({
      success: true,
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