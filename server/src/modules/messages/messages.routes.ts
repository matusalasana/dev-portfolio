import { Router } from "express";

import { MessagesController }
from "./messages.controller.js";

import { requireAuth }
from "../../middleware/auth.middleware.js";

import { validate }
from "../../middleware/validation.middleware.js";

import {
  createMessageSchema,
  updateMessageSchema,
} from "./messages.validation.js";

const router = Router();

// Public contact form
router.post(
  "/",
  validate(createMessageSchema),
  MessagesController.createMessage
);

// Admin routes
router.get(
  "/",
  requireAuth,
  MessagesController.getMessages
);

router.patch(
  "/:id/read",
  requireAuth,
  validate(updateMessageSchema),
  MessagesController.markAsRead
);

router.delete(
  "/:id",
  requireAuth,
  MessagesController.deleteMessage
);

export default router;