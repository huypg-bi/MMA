export const getAge = (yearOfBirth) => {
  if (!yearOfBirth) return null;
  return new Date().getFullYear() - yearOfBirth;
};
