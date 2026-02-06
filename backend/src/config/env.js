import dotenv from "dotenv";

dotenv.config();

const required = ["PORT", "DATABASE_URL", "JWT_SECRET", "TOKEN_EXPIRES_IN"];

required.forEach((key) => {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
});

export const env = {
  port: Number(process.env.PORT),
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET,
  tokenExpiresIn: process.env.TOKEN_EXPIRES_IN,
};
