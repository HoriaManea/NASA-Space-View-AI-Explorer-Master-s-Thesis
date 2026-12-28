import "server-only";
import { NextResponse, type NextRequest } from "next/server";
import type { z } from "zod";
import { issuesToFieldErrors } from "../lib/validation";
import type { ExpressResult } from "../server/express-client";

export function jsonError(status: number, detail: string): NextResponse {
  return NextResponse.json({ detail }, { status });
}

export function validationError(error: z.ZodError): NextResponse {
  return NextResponse.json(
    { detail: "Invalid data", errors: issuesToFieldErrors(error) },
    { status: 422 },
  );
}

export async function readJson(request: NextRequest): Promise<unknown> {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > 10_000) return undefined;
  try {
    return await request.json();
  } catch {
    return undefined;
  }
}

export function relay(result: ExpressResult): NextResponse {
  if (result.status === 204) {
    return new NextResponse(null, { status: 204 });
  }
  return NextResponse.json(result.data ?? { detail: "Unknown error" }, {
    status: result.status,
  });
}
