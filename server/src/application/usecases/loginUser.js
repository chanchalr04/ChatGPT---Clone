import bcrypt from "bcryptjs";

export const loginUser = async ({ userRepository }, { email, password }) => {
  const user = await userRepository.findByEmail(email);
  if (!user) {
    throw new Error("Invalid credentials.");
  }
  const matches = await bcrypt.compare(password, user.passwordHash);
  if (!matches) {
    throw new Error("Invalid credentials.");
  }
  return user;
};
