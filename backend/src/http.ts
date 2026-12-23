import type { Response } from "express";
import type { ZodError } from "zod";

function issuesToFieldErrors(error: ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.map(String).join(".") || "form"; // erorile fără câmp merg la "form"
    if (!(key in errors)) errors[key] = issue.message;
  }
  return errors;
}

function validationError(res: Response, zodError: ZodError): void {
  res
    .status(422)
    .json({ detail: "Invalid data", errors: issuesToFieldErrors(zodError) });
}

module.exports = { validationError };
