import jwt from "jsonwebtoken";
import { env } from "../../../config/env.js";

export const authenticate = (req, _res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    const error = new Error("Missing authentication token");
    error.statusCode = 401;
    return next(error);
  }

  const token = header.split(" ")[1];

  try {
    const payload = jwt.verify(token, env.jwtSecret);
    req.user = { id: payload.sub, email: payload.email };
    return next();
  } catch (error) {
    const authError = new Error("Invalid or expired token");
    authError.statusCode = 401;
    return next(authError);
  }
};
