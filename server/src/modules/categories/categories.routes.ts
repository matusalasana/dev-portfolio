import { Router } from "express";

import { CategoriesController }
from "./categories.controller.js";

import { requireAuth }
from "../../middleware/auth.middleware.js";

import { validate }
from "../../middleware/validation.middleware.js";

import {
  createCategorySchema,
} from "./categories.validation.js";

const router = Router();

router.get(
  "/",
  CategoriesController.getCategories
);

router.post(
  "/",
  requireAuth,
  validate(createCategorySchema),
  CategoriesController.createCategory
);

router.delete(
  "/:id",
  requireAuth,
  CategoriesController.deleteCategory
);

export default router;