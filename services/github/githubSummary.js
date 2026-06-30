const githubSummary = (profile, repositories) => {
  const technologies = new Set();

  let totalStars = 0;
  let totalForks = 0;
  let activeRepositories = 0;

  const today = new Date();

  repositories.forEach((repo) => {
    totalStars += repo.stars;
    totalForks += repo.forks;

    Object.keys(repo.languages || {}).forEach((lang) =>
      technologies.add(lang)
    );

    const days =
      (today - new Date(repo.updatedAt)) /
      (1000 * 60 * 60 * 24);

    if (days <= 180) activeRepositories++;
  });

  // Top repositories (by stars, then forks)
  const topRepositories = [...repositories]
    .sort((a, b) => {
      if (b.stars !== a.stars) {
        return b.stars - a.stars;
      }
      return b.forks - a.forks;
    })
    .slice(0, 10)
    .map((repo) => ({
      name: repo.name,
      description: repo.description,
      primaryLanguage: repo.language,
      technologies: Object.keys(repo.languages || {}),
      stars: repo.stars,
      forks: repo.forks,
      topics: repo.topics,
      updatedAt: repo.updatedAt,
    }));

  return {
    profile: {
      username: profile.login,
      name: profile.name,
      bio: profile.bio,
      followers: profile.followers,
      following: profile.following,
      publicRepositories: profile.public_repos,
      location: profile.location,
      createdAt: profile.created_at,
    },

    metrics: {
      totalRepositories: repositories.length,
      totalStars,
      totalForks,
      activeRepositories,
      technologyStack: [...technologies],
    },

    repositories: topRepositories,
  };
};

export default githubSummary;