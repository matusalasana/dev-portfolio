import type { NextFunction, Request, Response } from "express";
import { ADMIN_EMAIL } from "../configs/env.js";

export const requireAdmin = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (!ADMIN_EMAIL) {
    return res.status(503).json({ error: "Admin access is not configured" });
  }

  const email = req.user?.email;
  if (typeof email !== "string" || email.trim().toLowerCase() !== ADMIN_EMAIL) {
    return res.status(403).json({ error: "Admin access required" });
  }

  next();
};
