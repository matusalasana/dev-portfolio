import { Router } from "express";

import {
  CertificationsController,
} from "./certifications.controller.js";

import {
  requireAuth,
} from "../../middleware/auth.middleware.js";

import {
  validate,
} from "../../middleware/validation.middleware.js";

import {
  createCertificationSchema,
  updateCertificationSchema,
} from "./certifications.validation.js";

const router = Router();

router.get(
  "/",
  CertificationsController.getCertifications
);

router.post(
  "/",
  requireAuth,
  validate(createCertificationSchema),
  CertificationsController.createCertification
);

router.patch(
  "/:id",
  requireAuth,
  validate(updateCertificationSchema),
  CertificationsController.updateCertification
);

router.delete(
  "/:id",
  requireAuth,
  CertificationsController.deleteCertification
);

export default router;