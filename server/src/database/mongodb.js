import mongoose from "mongoose";
import { env } from "../config/env.js";

export const connectToDatabase = async () => {
  mongoose.set("strictQuery", true);
  await mongoose.connect(env.mongoUri);
  return mongoose.connection;
};
