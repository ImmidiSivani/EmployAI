const githubFormatter = (profile, repositories) => {
  const technologyStack = new Set();

  const formattedRepositories = repositories.map((repo) => {
    const repoLanguages = Object.keys(repo.languages || {});

    repoLanguages.forEach((lang) => technologyStack.add(lang));

    return {
      name: repo.name,
      description: repo.description || "",
      stars: repo.stars,
      forks: repo.forks,
      primaryLanguage: repo.language,
      languages: repoLanguages,
      topics: repo.topics || [],
      updatedAt: repo.updatedAt,
      htmlUrl: repo.htmlUrl,
    };
  });

  return {
    profile: {
      username: profile.login,
      name: profile.name,
      bio: profile.bio,
      followers: profile.followers,
      following: profile.following,
      publicRepos: profile.public_repos,
      avatar: profile.avatar_url,
      location: profile.location,
      createdAt: profile.created_at,
    },

    repositories: formattedRepositories,

    technologyStack: [...technologyStack],
  };
};

export default githubFormatter;