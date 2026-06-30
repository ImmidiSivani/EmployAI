import ai from "../ai/gemini.js";

const leetcodeAnalyzer = async (summary, score) => {
  const prompt = `
You are CareerIQ AI, a Senior Software Engineering Interviewer.

The Coding Score has already been calculated.

Coding Score:
${score.codingScore}/100

Score Breakdown:
${JSON.stringify(score.breakdown)}

LeetCode Profile:

${JSON.stringify(summary)}

Your task is to review the candidate's coding profile.

Evaluate:

1. Problem Solving Ability
2. Difficulty Distribution Review
3. Interview Readiness (Excellent, Good, Average, Poor)
4. Strengths
5. Weak Areas
6. Learning Roadmap
7. Actionable Recommendations

Rules:

- Do NOT recalculate the Coding Score.
- Base your review only on the provided profile.
- Be realistic and objective.
- Do not invent information.
- Recommendations should be prioritized.
- Return ONLY valid JSON.

{
  "problemSolving":"",
  "difficultyDistributionReview":"",
  "interviewReadiness":"",
  "strengths":[],
  "weakAreas":[],
  "learningRoadmap":[],
  "recommendations":[]
}
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",

    config: {
      responseMimeType: "application/json",
      systemInstruction: `
You are CareerIQ AI, an expert DSA mentor and Senior Technical Interviewer.

Provide recruiter-quality feedback for coding profiles.

Do not calculate the Coding Score.

Return only valid JSON.
`,
    },

    contents: prompt,
  });

  return JSON.parse(response.text);
};

export default leetcodeAnalyzer;