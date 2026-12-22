import z = require("zod");

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(8000),
  MONGODB_URI: z.string("is required").min(1, "cannot be empty"),
  DB_NAME: z.string("is required").min(1).default("authdb"),
  SECRET_KEY: z
    .string("is required")
    .min(32, "must be at least 32 characters long"),
  INTERNAL_API_KEY: z
    .string("is required")
    .min(32, "must be at least 32 characters long"),
  ACCESS_TOKEN_MINUTES: z.coerce.number().int().positive().default(15),
  REFRESH_TOKEN_DAYS: z.coerce.number().int().positive().default(7),
});

const result = envSchema.safeParse({ ...process.env });

if (!result.success) {
  const lines = result.error.issues.map(
    (i) => `  - ${i.path.join(".")}: ${i.message}`,
  );

  throw new Error(
    `Invalid environment variables in .env:\n${lines.join("\n")}`,
  );
}

const env = result.data;

const config = {
  port: env.PORT,
  mongodbUri: env.MONGODB_URI,
  dbName: env.DB_NAME,
  secretKey: env.SECRET_KEY,
  internalApiKey: env.INTERNAL_API_KEY,
  accessTokenMinutes: env.ACCESS_TOKEN_MINUTES,
  refreshTokenDays: env.REFRESH_TOKEN_DAYS,
};

export = config;
