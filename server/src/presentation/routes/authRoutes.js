import { Router } from "express";

export const createAuthRoutes = (controller) => {
  const router = Router();

  router.post("/signup", controller.signup);
  router.post("/login", controller.login);

  return router;
};
