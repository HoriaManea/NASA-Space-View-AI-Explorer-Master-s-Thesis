const z = require("zod");

const registerSchema = z.object({
  email: z.email("Invalid email").max(255, "Email is too long").toLowerCase(),
  password: z.password
    .string("Password is required")
    .min(8, "Password must be at least 8 characters long")
    .max(128, "Password must be at most 128 characters long"),
});

module.exports = { registerSchema };
