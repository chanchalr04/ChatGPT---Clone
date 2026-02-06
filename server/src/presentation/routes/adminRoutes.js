import { Router } from "express";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import { requireRole } from "../../middleware/roleMiddleware.js";

export const createAdminRoutes = (controller) => {
  const router = Router();

  router.get("/overview", authMiddleware, requireRole("admin"), controller.overview);

  return router;
};
