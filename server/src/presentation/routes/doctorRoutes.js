import { Router } from "express";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import { requireRole } from "../../middleware/roleMiddleware.js";

export const createDoctorRoutes = (controller) => {
  const router = Router();

  router.get("/", authMiddleware, controller.list);
  router.post("/", authMiddleware, requireRole("admin"), controller.create);

  return router;
};
