const extractUsername = (input) => {
  if (!input) return null;

  input = input.trim();

  if (input.includes("github.com")) {
    const parts = input.split("github.com/");
    return parts[1].split("/")[0];
  }

  return input;
};

export default extractUsername;