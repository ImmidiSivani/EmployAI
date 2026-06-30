import ai from "../ai/gemini.js";

const linkedinAnalyzer = async (summary) => {
  const prompt = `
You are an experienced recruiter.

Analyze the following LinkedIn profile text.

Provide:

1. LinkedIn Score (0-100) based on all sections of the profile, including headline, about, experience, and skills.
2. Recruiter Readiness
3. Profile Completeness
4. Headline Quality
5. About Section Quality
6. Experience Quality
7. Skills Evaluation
8. Strengths
9. Weaknesses
10. Missing Sections
11. Recommendations

Return ONLY valid JSON.

{
  "linkedinScore":0,
  "recruiterReadiness":"",
  "profileCompleteness":"",
  "headlineQuality":"",
  "aboutQuality":"",
  "experienceQuality":"",
  "skillsEvaluation":"",
  "strengths":[],
  "weaknesses":[],
  "missingSections":[],
  "recommendations":[]
}

LinkedIn Profile:

${summary.extractedText}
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

export default linkedinAnalyzer;