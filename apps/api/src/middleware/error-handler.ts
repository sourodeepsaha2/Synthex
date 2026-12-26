import type { NextFunction, Request, Response } from "express";
import type { ApiErrorResponse } from "@synthex/shared";
import { env } from "../config/env.js";
import { HttpError } from "../lib/http-error.js";
import { logger } from "../lib/logger.js";

function isMalformedJsonError(err: unknown): boolean {
  if (!(err instanceof SyntaxError)) {
    return false;
  }
  const candidate = err as SyntaxError & { status?: number; type?: string };
  return candidate.status === 400 || candidate.type === "entity.parse.failed";
}

export function errorHandlerMiddleware(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
): void {
  const requestId =
    typeof res.locals["requestId"] === "string"
      ? res.locals["requestId"]
      : undefined;

  if (isMalformedJsonError(err)) {
    const body: ApiErrorResponse = {
      error: {
        code: "INVALID_JSON",
        message: "Request body contains malformed JSON",
        requestId,
      },
    };
    res.status(400).json(body);
    return;
  }

  if (err instanceof HttpError) {
    const body: ApiErrorResponse = {
      error: {
        code: err.code,
        message: err.message,
        requestId,
      },
    };
    res.status(err.statusCode).json(body);
    return;
  }

  logger.error("Unhandled request error", {
    requestId,
    method: req.method,
    path: req.originalUrl,
    error: err instanceof Error ? err.message : String(err),
    stack:
      env.NODE_ENV === "development" && err instanceof Error
        ? err.stack
        : undefined,
  });

  const body: ApiErrorResponse = {
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: "An unexpected error occurred",
      requestId,
    },
  };

  res.status(500).json(body);
}
