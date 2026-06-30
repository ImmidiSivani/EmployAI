import ai from "../ai/gemini.js";

const leetcodeAnalyzer = async (summary) => {
  const prompt = `
You are a Senior Software Engineering Interviewer.

Analyze this LeetCode profile.

Evaluate:

1. Coding Score (0-100)  based on the number of problems solved, difficulty distribution, and consistency of submissions.

2. Problem Solving Ability

3. Difficulty Distribution

4. Interview Readiness

5. Strengths

6. Weak Areas

7. Learning Roadmap

8. Recommendations

Return ONLY JSON.

{
  "codingScore":0,
  "problemSolving":"",
  "difficultyDistribution":"",
  "interviewReadiness":"",
  "strengths":[],
  "weakAreas":[],
  "learningRoadmap":[],
  "recommendations":[]
}

LeetCode Summary:

${JSON.stringify(summary)}
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",

    contents: prompt,

    config: {
      responseMimeType: "application/json",
    },
  });

  return JSON.parse(response.text);
};

export default leetcodeAnalyzer;