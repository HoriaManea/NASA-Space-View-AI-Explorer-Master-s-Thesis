import type { z } from "zod";

export type FieldErrors = Record<string, string | undefined>;

export function issuesToFieldErrors(error: z.ZodError): FieldErrors {
  const errors: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path.map(String).join(".") || "form";
    if (!(key in errors)) errors[key] = issue.message;
  }
  return errors;
}

export type ValidationResult<T> =
  | { data: T; errors: FieldErrors }
  | { data: null; errors: FieldErrors };

export function validate<S extends z.ZodType>(
  schema: S,
  values: unknown,
): ValidationResult<z.output<S>> {
  const result = schema.safeParse(values);
  if (result.success) {
    return { data: result.data, errors: {} };
  }
  return { data: null, errors: issuesToFieldErrors(result.error) };
}
