import { z } from "zod";

export const createCurrentlyWorkingSchema = z.object({
  title: z.string().trim().min(2).max(160),
  description: z.string().trim().min(2).max(500),
  orderIndex: z.number().int().min(0).default(0),
});

export const updateCurrentlyWorkingSchema =
  createCurrentlyWorkingSchema.partial();

export type CreateCurrentlyWorkingInput = z.infer<
  typeof createCurrentlyWorkingSchema
>;
export type UpdateCurrentlyWorkingInput = z.infer<
  typeof updateCurrentlyWorkingSchema
>;
