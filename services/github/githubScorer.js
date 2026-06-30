import githubFormatter from "./githubFormatter.js";
const githubScorer = (githubData) => {
  const { profile, repositories, technologyStack } = githubData;

  let githubScore = 0;

  const breakdown = {};

  // --------------------------------
  // Profile Completeness (15)
  // --------------------------------

  let profileScore = 0;

  if (profile.name) profileScore += 3;
  if (profile.bio) profileScore += 3;
  if (profile.avatar) profileScore += 3;
  if (profile.followers >= 1) profileScore += 3;
  if (profile.publicRepos >= 5) profileScore += 3;

  breakdown.profile = profileScore;

  githubScore += profileScore;

  // --------------------------------
  // Repository Quality (20)
  // --------------------------------

  let repositoriesWithDescription = repositories.filter(
    (repo) => repo.description
  ).length;

  let repositoryQuality = repositories.length
    ? (repositoriesWithDescription / repositories.length) * 20
    : 0;

  repositoryQuality = Math.round(repositoryQuality);

  breakdown.repositoryQuality = repositoryQuality;

  githubScore += repositoryQuality;

  // --------------------------------
  // Technology Diversity (20)
  // --------------------------------

  let technologyScore = Math.min(
    technologyStack.length * 2,
    20
  );

  breakdown.technologyDiversity = technologyScore;

  githubScore += technologyScore;

  // --------------------------------
  // Repository Activity (15)
  // --------------------------------

  let activeRepos = 0;

  const today = new Date();

  repositories.forEach((repo) => {
    const days =
      (today - new Date(repo.updatedAt)) /
      (1000 * 60 * 60 * 24);

    if (days <= 180) activeRepos++;
  });

  let activityScore = repositories.length
    ? (activeRepos / repositories.length) * 15
    : 0;

  activityScore = Math.round(activityScore);

  breakdown.activity = activityScore;

  githubScore += activityScore;

  // --------------------------------
  // Project Diversity (15)
  // --------------------------------

  const uniqueTopics = new Set();

  repositories.forEach((repo) => {
    repo.topics.forEach((topic) => uniqueTopics.add(topic));
  });

  let diversityScore = Math.min(
    uniqueTopics.size * 2,
    15
  );

  breakdown.projectDiversity = diversityScore;

  githubScore += diversityScore;

  // --------------------------------
  // Community Impact (15)
  // --------------------------------

  const totalStars = repositories.reduce(
    (sum, repo) => sum + repo.stars,
    0
  );

  const totalForks = repositories.reduce(
    (sum, repo) => sum + repo.forks,
    0
  );

  let communityScore = 0;

  communityScore += Math.min(profile.followers, 5);
  communityScore += Math.min(totalStars, 5);
  communityScore += Math.min(totalForks, 5);

  breakdown.communityImpact = communityScore;

  githubScore += communityScore;

  return {
    githubScore: Math.min(Math.round(githubScore), 100),
    breakdown,
  };
};


export default githubScorer;