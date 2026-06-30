import ai from "../ai/gemini.js";
import extractPdfText from "../pdf/extractPdfText.js";
import resumeScorer from "./resumeScorer.js";

const analyzeResume = async (resumePath, jobDescription) => {
  // Extract text from PDF
  const resumeText = await extractPdfText(resumePath);

  // Calculate ATS Score
  const atsScore = resumeScorer(resumeText);

  const prompt = `
Analyze the following resume against the given job description.

Resume:

${resumeText}

Job Description:

${jobDescription}

The ATS Score has already been calculated.

ATS Score:
${atsScore.atsScore}/100

ATS Breakdown:

${JSON.stringify(atsScore.breakdown)}

Your task is to evaluate ONLY the resume's relevance to the job description.

Provide:

1. Resume Match Percentage (0-100)
2. Missing Skills
3. Missing Technologies
4. Missing Keywords
5. Missing Responsibilities
6. Resume Strengths
7. Resume Weaknesses
8. Actionable Recommendations

Rules:

- Do NOT recalculate the ATS Score.
- Resume Match should measure how well the resume aligns with the job description.
- Missing items must exist in the Job Description but not in the Resume.
- Do not invent skills or experience.
- Recommendations should be specific and prioritized.
- Return ONLY valid JSON.

{
  "resumeMatch":0,
  "missingSkills":[],
  "missingTechnologies":[],
  "missingKeywords":[],
  "missingResponsibilities":[],
  "strengths":[],
  "weaknesses":[],
  "recommendations":[]
}
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",

    config: {
      systemInstruction: `
You are CareerIQ AI, an expert ATS system and Senior Technical Recruiter.

Your role is to compare resumes with job descriptions.

Do NOT calculate the ATS Score.

Only evaluate:

- Resume Match
- Missing Skills
- Missing Technologies
- Missing Keywords
- Missing Responsibilities
- Strengths
- Weaknesses
- Recommendations

Rules:

- Be objective.
- Be realistic.
- Do not invent information.
- Missing items must exist in the Job Description.
- Return ONLY valid JSON.
`,
      responseMimeType: "application/json",
    },

    contents: prompt,
  });

  const analysis = JSON.parse(response.text);

  return {
    atsScore,
    analysis,
  };
};

export default analyzeResume;