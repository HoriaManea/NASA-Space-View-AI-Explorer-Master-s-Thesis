import { z } from "zod";
import type { FieldErrors } from "./validation";

export class ApiError extends Error {
  fieldErrors: FieldErrors;

  constructor(message: string, fieldErrors: FieldErrors = {}) {
    super(message);
    this.fieldErrors = fieldErrors;
  }
}

const errorBodySchema = z.object({ errors: z.record(z.string(), z.string()) });

export async function toApiError(
  res: Response,
  message: string,
): Promise<ApiError> {
  return new ApiError();
}
