import { z } from "zod";

export const completeProfileSchema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters"),

  email: z
    .string()
    .email("Invalid email address")
    .optional()
    .or(z.literal("")),

  state: z
    .string()
    .min(1, "Please select a state"),

  district: z
    .string()
    .min(1, "Please select a district"),

  farmerType: z
    .string()
    .min(1, "Please select farmer type"),
});

export type CompleteProfileSchema =
  z.infer<
    typeof completeProfileSchema
  >;