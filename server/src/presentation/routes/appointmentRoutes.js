import { Router } from "express";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import { requireRole } from "../../middleware/roleMiddleware.js";

export const createAppointmentRoutes = (controller) => {
  const router = Router();

  router.post("/", authMiddleware, requireRole("patient"), controller.create);
  router.get("/me", authMiddleware, requireRole("patient"), controller.listForPatient);
  router.get("/", authMiddleware, requireRole("admin"), controller.listAll);

  return router;
};
