import "server-only";
import { config } from "./config";

export type ExpressResult = {
  status: number;
  data: unknown;
};

type CallOptions = {
  method?: "GET" | "POST";
  body?: unknown;
  authorization?: string | null;
};

export async function callExpress(
  path: string,
  options: CallOptions = {},
): Promise<ExpressResult> {
  const headers: Record<string, string> = {
    "X-Internal-Key": config.internalApiKey,
  };
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  if (options.authorization) headers["Authorization"] = options.authorization;

  try {
    const res = await fetch(`${config.expressApiUrl}${path}`, {
      method: options.method ?? "GET",
      headers,
      body:
        options.body !== undefined ? JSON.stringify(options.body) : undefined,
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    const text = await res.text();
    let data: unknown = null;
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = null;
      }
    }
    return { status: res.status, data };
  } catch {
    return { status: 502, data: { detail: "Backend unavailable" } };
  }
}
