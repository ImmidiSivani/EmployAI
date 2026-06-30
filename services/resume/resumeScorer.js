const resumeScorer = (resumeText) => {
  const text = resumeText.toLowerCase();

  let score = 0;
  const breakdown = {};

  // --------------------------
  // Contact Information (10)
  // --------------------------
  let contact = 0;

  if (/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(resumeText))
    contact += 4;

  if (/\+?\d[\d\s()-]{8,}/.test(resumeText))
    contact += 4;

  if (
    text.includes("linkedin") ||
    text.includes("github")
  )
    contact += 2;

  breakdown.contactInformation = contact;
  score += contact;

  // --------------------------
  // Resume Sections (20)
  // --------------------------
  let sections = 0;

  const sectionNames = [
    "skills",
    "experience",
    "education",
    "projects",
    "certifications"
  ];

  sectionNames.forEach(section => {
    if (text.includes(section))
      sections += 4;
  });

  sections = Math.min(sections, 20);

  breakdown.sections = sections;
  score += sections;

  // --------------------------
  // Skills (15)
  // --------------------------
  let skills = 0;

  const skillCount = (
    resumeText.match(/,/g) || []
  ).length;

  if (skillCount >= 20)
    skills = 15;
  else if (skillCount >= 10)
    skills = 10;
  else if (skillCount >= 5)
    skills = 5;

  breakdown.skills = skills;
  score += skills;

  // --------------------------
  // Experience (20)
  // --------------------------
  let experience = 0;

  if (text.includes("experience"))
    experience += 10;

  const actionVerbs = [
    "developed",
    "implemented",
    "designed",
    "built",
    "created",
    "optimized"
  ];

  const found = actionVerbs.filter(v =>
    text.includes(v)
  ).length;

  experience += Math.min(found * 2, 10);

  breakdown.experience = experience;
  score += experience;

  // --------------------------
  // Education (10)
  // --------------------------
  let education = 0;

  if (
    text.includes("b.tech") ||
    text.includes("bachelor")
  )
    education += 5;

  if (
    text.includes("cgpa") ||
    text.includes("gpa")
  )
    education += 5;

  breakdown.education = education;
  score += education;

  // --------------------------
  // Projects (15)
  // --------------------------
  let projects = 0;

  if (text.includes("projects"))
    projects += 5;

  if (
    text.includes("github") ||
    text.includes("demo")
  )
    projects += 5;

  if (
    text.includes("react") ||
    text.includes("node") ||
    text.includes("java")
  )
    projects += 5;

  breakdown.projects = projects;
  score += projects;

  // --------------------------
  // Readability (10)
  // --------------------------
  let readability = 10;

  if (resumeText.length < 1000)
    readability -= 2;

  breakdown.readability = readability;
  score += readability;

  return {
    atsScore: Math.min(score, 100),
    breakdown
  };
};

export default resumeScorer;