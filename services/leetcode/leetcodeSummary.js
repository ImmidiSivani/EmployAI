const leetcodeSummary = (user) => {
  const solved = {};

  user.submitStats.acSubmissionNum.forEach((item) => {
    solved[item.difficulty] = item.count;
  });

  return {
    profile: {
      username: user.username,
      realName: user.profile.realName,
      ranking: user.profile.ranking,
      reputation: user.profile.reputation,
      school: user.profile.school,
      company: user.profile.company,
      country: user.profile.countryName,
    },

    stats: {
      totalSolved: solved.All || 0,
      easySolved: solved.Easy || 0,
      mediumSolved: solved.Medium || 0,
      hardSolved: solved.Hard || 0,
    },

    skills: user.profile.skillTags,
  };
};

export default leetcodeSummary;