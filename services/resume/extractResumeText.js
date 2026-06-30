import fs from "fs";


const extractResumeText = async (filePath) => {
  try {
    const buffer = fs.readFileSync(filePath);

    const data = await pdfParse(buffer);

    return data.text;
  } catch (error) {
    console.error(error);   // 👈 Add this
    throw error;            // 👈 Don't hide the real error
    throw new Error("Failed to extract resume text");
  }
};

export default extractResumeText;