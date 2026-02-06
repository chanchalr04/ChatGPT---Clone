export const registerUser = async ({ userRepository }, payload) => {
  const existing = await userRepository.findByEmail(payload.email);
  if (existing) {
    throw new Error("Email already in use.");
  }
  const user = await userRepository.create(payload);
  return user;
};
