import { z } from "zod";

const emailField = z
  .email("Invalid email")
  .max(255, "Email is too long")
  .toLowerCase();

const newPasswordField = z
  .string("Password is required")
  .min(8, "Password must be at least 8 characters long")
  .max(128, "Password must be at most 128 characters long");

export const registerSchema = z.object({
  email: emailField,
  password: newPasswordField,
});
