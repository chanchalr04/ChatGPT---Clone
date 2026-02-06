import { env } from "./config/env.js";
import { createServer } from "./interfaces/http/server.js";

const app = createServer();

app.listen(env.port, () => {
  console.log(`API listening on http://localhost:${env.port}`);
});
