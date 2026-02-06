import { createApp } from "./app.js";
import { connectToDatabase } from "./database/mongodb.js";
import { env } from "./config/env.js";

const startServer = async () => {
  await connectToDatabase();
  const app = createApp();

  app.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`);
  });
};

startServer();
