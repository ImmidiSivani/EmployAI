import ai from "../ai/gemini.js";

const githubAnalyzer = async (githubSummary) => {
  const prompt = `
You are an experienced  Recruiter.

Analyze the following GitHub profile summary.

Evaluate:

1. GitHub Score (0-100) based on repository quality, diversity, technology stack, project complexity, repository activity, and community impact.
2. Repository Quality
3. Repository Diversity
4. Technology Stack
5. Project Complexity
6. Repository Activity
7. Community Impact
8. Strengths
9. Weaknesses
10. Personalized Recommendations

Guidelines:

- Repository Quality:
  Consider repository descriptions, stars, forks and technologies.

- Repository Diversity:
  Evaluate the variety of projects and technologies.

- Technology Stack:
  Identify the major technologies.

- Project Complexity:
  Beginner / Intermediate / Advanced.

- Repository Activity:
  Based on recent updates.

- Community Impact:
  Based on stars, forks and followers.

Return ONLY valid JSON.

{
  "githubScore":0,
  "repositoryQuality":"",
  "repositoryDiversity":"",
  "technologyStack":[],
  "projectComplexity":"",
  "repositoryActivity":"",
  "communityImpact":"",
  "strengths":[],
  "weaknesses":[],
  "recommendations":[]
}

GitHub Summary:

${JSON.stringify(githubSummary)}
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

const text = response.text
  .replace(/```json/g, "")
  .replace(/```/g, "")
  .trim();

console.log(text);

return JSON.parse(text);
};

export default githubAnalyzer;