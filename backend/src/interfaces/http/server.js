import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import authRoutes from "./routes/authRoutes.js";
import healthRoutes from "./routes/healthRoutes.js";

export const createServer = () => {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: "*" }));
  app.use(express.json({ limit: "10kb" }));
  app.use(morgan("combined"));

  app.use("/api", healthRoutes);
  app.use("/api/auth", authRoutes);

  app.use((error, _req, res, _next) => {
    const status = error.statusCode || 500;
    const message = error.message || "Unexpected error";

    res.status(status).json({
      message,
      status,
    });
  });

  return app;
};
