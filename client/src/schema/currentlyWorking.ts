import { z } from "zod";

export const createCurrentlyWorkingSchema = z.object({
  title: z.string().trim().min(2, "Enter at least 2 characters").max(160),
  description: z
    .string()
    .trim()
    .min(2, "Enter at least 2 characters")
    .max(500),
  orderIndex: z.coerce.number().int().min(0),
});

export type CurrentlyWorkingFormData = z.infer<
  typeof createCurrentlyWorkingSchema
>;
export type CurrentlyWorkingFormInput = z.input<
  typeof createCurrentlyWorkingSchema
>;
