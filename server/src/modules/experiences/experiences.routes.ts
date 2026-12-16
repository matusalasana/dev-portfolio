import { Router } from "express";

import { ExperiencesController }
from "./experiences.controller.js";

import { requireAuth }
from "../../middleware/auth.middleware.js";

import { validate }
from "../../middleware/validation.middleware.js";

import {
  createExperienceSchema,
  updateExperienceSchema
} from "./experiences.validation.js";

const router = Router();

router.get(
  "/",
  ExperiencesController.getExperiences
);

router.post(
  "/",
  requireAuth,
  validate(createExperienceSchema),
  ExperiencesController.createExperience
);

router.patch(
  "/:id",
  requireAuth,
  validate(updateExperienceSchema),
  ExperiencesController.updateExperience
);

router.delete(
  "/:id",
  requireAuth,
  ExperiencesController.deleteExperience
);

export default router;