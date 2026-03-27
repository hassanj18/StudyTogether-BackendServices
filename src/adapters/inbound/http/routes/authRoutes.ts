import { Router } from "express";
import { AuthController } from "../controllers/AuthController";

export function buildAuthRoutes(controller: AuthController) {
  const router = Router();

  router.post("/signup", controller.signup);
  router.post("/login", controller.loginHandler);
  router.post("/logout", controller.logoutHandler);
  router.get("/verify", controller.verifyHandler);
  router.post("/refresh", controller.refreshHandler);

  return router;
}
