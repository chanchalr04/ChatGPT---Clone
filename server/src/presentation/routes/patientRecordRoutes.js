import { Router } from "express";
import { authMiddleware } from "../../middleware/authMiddleware.js";
import { requireRole } from "../../middleware/roleMiddleware.js";

export const createPatientRecordRoutes = (controller) => {
  const router = Router();

  router.get("/me", authMiddleware, requireRole("patient"), controller.get);
  router.put("/me", authMiddleware, requireRole("patient"), controller.upsert);

  return router;
};
