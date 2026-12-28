import { registerSchema } from "@/app/lib/schemas";
import { callExpress } from "@/app/server/express-client";
import { readJson, relay, validationError } from "@/app/server/http";
import { NextRequest } from "next/server";
import { relative } from "path";

export async function POST(request: NextRequest) {
  const parsed = registerSchema.safeParse(await readJson(request));

  if (!parsed.success) {
    return validationError(parsed.error);
  }

  const result = await callExpress("/auth/register", {
    method: "POST",
    body: parsed.data,
  });

  return relay(result);
}
