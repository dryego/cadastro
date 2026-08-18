import { Router } from "express";
import { validate } from "../../../middlewares/Validate";
import { loginSchema } from "../schemas/LoginSchema"; // Atente-se ao typo no nome da pasta/arquivo: Screma
import { asyncHandler } from "../../../middlewares/asyncHandler";
import { authController } from "../../../container/LoginContainer";

const router = Router();

router.post(
  "/login",
  validate(loginSchema),
  asyncHandler(authController.login.bind(authController)),
);

export default router;
