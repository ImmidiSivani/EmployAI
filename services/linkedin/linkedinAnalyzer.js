import ai from "../ai/gemini.js";

const linkedinAnalyzer = async (summary, score) => {
  const prompt = `
You are CareerIQ AI, an experienced Technical Recruiter and LinkedIn Profile Reviewer.

The LinkedIn profile has already been evaluated by CareerIQ.





LinkedIn Profile:

${summary.extractedText}

Your task is to review the profile and provide qualitative feedback.

Evaluate:

1. Recruiter Readiness (Excellent, Good, Average, Poor)
2. Profile Completeness Review
3. Headline Review
4. About Section Review
5. Experience Review
6. Skills Review
7. Strengths
8. Weaknesses
9. Missing Sections
10. Prioritized Recommendations

Rules:


- Base your analysis only on the provided profile.
- Do not invent information.
- Recommendations should be specific and actionable.
- Mention missing sections only if they are actually absent.
- Return ONLY valid JSON.

{
  "recruiterReadiness": "",
  "profileCompletenessReview": "",
  "headlineReview": "",
  "aboutReview": "",
  "experienceReview": "",
  "skillsReview": "",
  "strengths": [],
  "weaknesses": [],
  "missingSections": [],
  "recommendations": []
}
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",

    config: {
      responseMimeType: "application/json",
      systemInstruction: `
You are CareerIQ AI, an expert LinkedIn Profile Reviewer and Senior Technical Recruiter.

Your responsibility is to review LinkedIn profiles professionally.

Provide constructive, recruiter-focused feedback.

Never invent information.

Never calculate the LinkedIn score.

Return only valid JSON.
`,
    },

    contents: prompt,
  });

  return JSON.parse(response.text);
};

export default linkedinAnalyzer;