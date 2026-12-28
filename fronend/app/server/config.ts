import "server-only";
import { z } from "zod";

const envSchema = z.object({
  EXPRESS_API_URL: z.url("must be a valid URL, e.g. http://localhost:8000"),
  INTERNAL_API_KEY: z
    .string("is required")
    .min(32, "must be at least 32 characters long"),
  COOKIE_SECURE: z
    .enum(["true", "false"])
    .default("false")
    .transform((v) => v === "true"),
});

let cached: z.output<typeof envSchema> | undefined;

function env() {
  if (!cached) {
    const result = envSchema.safeParse({ ...process.env });
    if (!result.success) {
      const lines = result.error.issues.map(
        (i) => `  - ${i.path.join(".")}: ${i.message}`,
      );
      throw new Error(
        `Invalid environment variables in .env.local:\n${lines.join("\n")}`,
      );
    }
    cached = result.data;
  }
  return cached;
}

export const config = {
  get expressApiUrl(): string {
    return env().EXPRESS_API_URL.replace(/\/$/, "");
  },
  get internalApiKey(): string {
    return env().INTERNAL_API_KEY;
  },
  get cookieSecure(): boolean {
    return env().COOKIE_SECURE;
  },
};
