import { Router } from "express";

import { BlogsController }
from "./blogs.controller.js";

import { requireAuth }
from "../../middleware/auth.middleware.js";

import { upload }
from "../../middleware/upload.middleware.js";

import { validate }
from "../../middleware/validation.middleware.js";

import {
  createBlogSchema,
  updateBlogSchema,
} from "./blogs.validation.js";

const router = Router();

router.get(
  "/",
  BlogsController.getBlogs
);

router.get(
  "/:id",
  BlogsController.getBlogById
);

router.post(
  "/",
  requireAuth,
  upload.single("thumbnail"),
  BlogsController.createBlog
);

router.patch(
  "/:id",
  requireAuth,
  BlogsController.updateBlog
);

router.post(
  "/:id/thumbnail",
  requireAuth,
  upload.single("thumbnail"),
  BlogsController.updateThumbnail
);


router.delete(
  "/:id",
  requireAuth,
  BlogsController.deleteBlog
);

export default router;