const leetcodeScorer = (summary) => {
  const { stats } = summary;

  let score = 0;
  const breakdown = {};

  // --------------------------
  // Problems Solved (40)
  // --------------------------
  let solvedScore = 0;

  if (stats.totalSolved >= 800) solvedScore = 40;
  else if (stats.totalSolved >= 500) solvedScore = 35;
  else if (stats.totalSolved >= 300) solvedScore = 28;
  else if (stats.totalSolved >= 150) solvedScore = 20;
  else if (stats.totalSolved >= 50) solvedScore = 10;

  breakdown.problemSolving = solvedScore;
  score += solvedScore;

  // --------------------------
  // Difficulty Distribution (25)
  // --------------------------
  let difficultyScore = 0;

  if (stats.easySolved >= 50) difficultyScore += 5;
  if (stats.mediumSolved >= 100) difficultyScore += 10;
  if (stats.hardSolved >= 30) difficultyScore += 10;

  breakdown.difficultyDistribution = difficultyScore;
  score += difficultyScore;

  // --------------------------
  // Profile Strength (20)
  // --------------------------
  let profileScore = 0;

  if (summary.profile.realName) profileScore += 5;
  if (summary.profile.school) profileScore += 5;
  if (summary.profile.company) profileScore += 5;
  if (summary.skills?.length) profileScore += 5;

  breakdown.profileStrength = profileScore;
  score += profileScore;

  // --------------------------
  // Ranking Bonus (15)
  // --------------------------
  let rankingScore = 0;

  const ranking = summary.profile.ranking;

  if (ranking && ranking <= 5000) rankingScore = 15;
  else if (ranking && ranking <= 10000) rankingScore = 12;
  else if (ranking && ranking <= 25000) rankingScore = 8;
  else if (ranking && ranking <= 50000) rankingScore = 5;

  breakdown.ranking = rankingScore;
  score += rankingScore;

  return {
    codingScore: Math.min(score, 100),
    breakdown,
  };
};

export default leetcodeScorer;