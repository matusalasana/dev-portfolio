import { Router } from "express";
import { requireAuth } from "../../middleware/auth.middleware.js";
import { requireAdmin } from "../../middleware/admin.middleware.js";
import { validate } from "../../middleware/validation.middleware.js";
import { CurrentlyWorkingController } from "./currently-working.controller.js";
import {
  createCurrentlyWorkingSchema,
  updateCurrentlyWorkingSchema,
} from "./currently-working.validation.js";

const router = Router();

router.get("/", CurrentlyWorkingController.getItems);
router.post(
  "/",
  requireAuth,
  requireAdmin,
  validate(createCurrentlyWorkingSchema),
  CurrentlyWorkingController.createItem,
);
router.patch(
  "/:id",
  requireAuth,
  requireAdmin,
  validate(updateCurrentlyWorkingSchema),
  CurrentlyWorkingController.updateItem,
);
router.delete(
  "/:id",
  requireAuth,
  requireAdmin,
  CurrentlyWorkingController.deleteItem,
);

export default router;
