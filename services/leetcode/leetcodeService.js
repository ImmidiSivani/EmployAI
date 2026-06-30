import axios from "axios";

const ENDPOINT = "https://leetcode.com/graphql";

const query = `
query getUserProfile($username: String!) {

  matchedUser(username: $username) {

    username

    profile {
      realName
      userAvatar
      ranking
      reputation
      aboutMe
      school
      company
      countryName
      skillTags
    }

    submitStats {
      acSubmissionNum {
        difficulty
        count
      }
    }

  }

}
`;

const leetcodeService = async (username) => {
  const { data } = await axios.post(ENDPOINT, {
    query,
    variables: {
      username,
    },
  });

  if (!data.data.matchedUser) {
    throw new Error("LeetCode user not found");
  }

  return data.data.matchedUser;
};

export default leetcodeService;