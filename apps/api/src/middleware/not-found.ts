import type { Request, Response } from "express";
import type { ApiErrorResponse } from "@synthex/shared";

export function notFoundMiddleware(req: Request, res: Response): void {
  const requestId =
    typeof res.locals["requestId"] === "string"
      ? res.locals["requestId"]
      : undefined;

  const body: ApiErrorResponse = {
    error: {
      code: "NOT_FOUND",
      message: `Route ${req.method} ${req.originalUrl} not found`,
      requestId,
    },
  };

  res.status(404).json(body);
}
