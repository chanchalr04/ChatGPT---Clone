import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";

export class LoginUser {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute({ email, password }) {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      const error = new Error("Invalid credentials");
      error.statusCode = 401;
      throw error;
    }

    const matches = await bcrypt.compare(password, user.password);
    if (!matches) {
      const error = new Error("Invalid credentials");
      error.statusCode = 401;
      throw error;
    }

    // JWTs keep authentication stateless, which scales horizontally.
    const token = jwt.sign({ sub: user.id, email: user.email }, env.jwtSecret, {
      expiresIn: env.tokenExpiresIn,
    });

    return {
      token,
      user: { id: user.id, email: user.email, name: user.name },
    };
  }
}
