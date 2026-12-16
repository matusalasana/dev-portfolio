import { Router } from "express";
import { AdminController } from "./admin.controller.js";
import { requireAuth } from "../../middleware/auth.middleware.js";


const router = Router();


router.get(
  "/blogs",
  requireAuth,
  AdminController.getAllBlogs
);


export default router;