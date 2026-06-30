import axios from "axios";
import githubFormatter from "./githubFormatter.js";

const BASE_URL = "https://api.github.com";
console.log("githubService called");
const githubService = async (username) => {
  try {
    // Profile
    const { data: profile } = await axios.get(
      `${BASE_URL}/users/${username}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        },
      }
    );

    // Repositories
    const { data: repositories } = await axios.get(
      `${BASE_URL}/users/${username}/repos?sort=updated&per_page=100`,
      {
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        },
      }
    );

 const reposWithLanguages = await Promise.all(
  repositories.map(async (repo) => {
    try {
      // Languages
      const { data: languages } = await axios.get(
        `${BASE_URL}/repos/${username}/${repo.name}/languages`,
        {
          headers: {
            Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
            Accept: "application/vnd.github+json",
          },
        }
      );

      // README
      let hasReadme = false;
      console.log(`${BASE_URL}/repos/${username}/${repo.name}/readme`);

      try {
        await axios.get(
          `${BASE_URL}/repos/${username}/${repo.name}/readme`,
          {
            headers: {
              Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
              Accept: "application/vnd.github.raw+json",
            },
          }
        );

        hasReadme = true;
      } catch {
        hasReadme = false;
      }
      console.log(repo.name, hasReadme);

      return {
        name: repo.name,
        description: repo.description,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        language: repo.language,
        topics: repo.topics || [],
        updatedAt: repo.updated_at,
        htmlUrl: repo.html_url,
        languages,
        hasReadme,
      };
    } catch {
      return {
        name: repo.name,
        description: repo.description,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        language: repo.language,
        topics: repo.topics || [],
        updatedAt: repo.updated_at,
        htmlUrl: repo.html_url,
        languages: {},
        hasReadme: false,
      };
    }
  })
);

    return {
      profile,
      repositories: reposWithLanguages,
    };
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "Failed to fetch GitHub profile"
    );
  }
  const formattedData = githubFormatter(
  profile,
  reposWithLanguages
);

return formattedData;
};


export default githubService;