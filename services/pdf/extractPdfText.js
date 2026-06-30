import fs from "fs/promises";
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf.mjs";

const extractPdfText = async (filePath) => {
  const pdfBuffer = await fs.readFile(filePath);

  const pdf = await pdfjsLib.getDocument({
    data: new Uint8Array(pdfBuffer),
  }).promise;

  let extractedText = "";

  for (let page = 1; page <= pdf.numPages; page++) {
    const currentPage = await pdf.getPage(page);

    const textContent = await currentPage.getTextContent();

    const pageText = textContent.items
      .map((item) => item.str)
      .join(" ");

    extractedText += pageText + "\n";
  }

  return extractedText.trim();
};

export default extractPdfText;