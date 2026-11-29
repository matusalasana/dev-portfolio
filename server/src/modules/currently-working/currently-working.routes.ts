import { Router } from "express";
import { requireAuth } from "../../middleware/auth.middleware";
import { requireAdmin } from "../../middleware/admin.middleware";
import { validate } from "../../middleware/validation.middleware";
import { CurrentlyWorkingController } from "./currently-working.controller";
import {
  createCurrentlyWorkingSchema,
  updateCurrentlyWorkingSchema,
} from "./currently-working.validation";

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
