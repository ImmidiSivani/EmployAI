// import fs from "fs";
// import ai from "../ai/gemini.js";

// const analyzeResume = async (resumePath, jobDescription) => {
//   const pdfBytes = fs.readFileSync(resumePath);

//   const prompt = `
// You are an expert ATS Resume Analyzer.

// Analyze the uploaded resume against the following Job Description.

// Job Description:

// ${jobDescription}

// Return ONLY valid JSON.

// {
//   "resumeMatchScore": 0,
//   "atsScore": 0,
//   "missingSkills": [],
//   "missingKeywords": [],
//   "missingResponsibilities": [],
//   "strengths": [],
//   "weaknesses": [],
//   "recommendations": []
// }
// `;

//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",

//     contents: [
//       {
//         inlineData: {
//           mimeType: "application/pdf",
//           data: pdfBytes.toString("base64"),
//         },
//       },
//       {
//         text: prompt,
//       },
//     ],
//   });

//   return response.text;
// };

// export default analyzeResume;



import ai from "../ai/gemini.js";
import extractPdfText from "../pdf/extractPdfText.js";

const analyzeResume = async (resumePath, jobDescription) => {

  const resumeText = await extractPdfText(resumePath);

  const prompt = `
You are an experienced ATS system and Technical Recruiter.

Analyze the following Resume against the Job Description.

Resume:

${resumeText}

Job Description:

${jobDescription}

Return ONLY JSON.

{
  "resumeMatch":0,
  "atsMatchScore":0,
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

    contents: prompt,

    config: {
      responseMimeType: "application/json",
    },
  });

  return JSON.parse(response.text);
};

export default analyzeResume;