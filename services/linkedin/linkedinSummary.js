const linkedinSummary = (text) => {
  return {
    extractedText: text,
    totalCharacters: text.length,
    totalWords: text.split(/\s+/).length,
  };
};

export default linkedinSummary;