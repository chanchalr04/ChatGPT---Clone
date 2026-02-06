import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";

export const createToken = (user) =>
  jwt.sign(
    { sub: user.id, role: user.role, name: user.name, email: user.email },
    env.jwtSecret,
    { expiresIn: env.jwtExpiresIn }
  );
