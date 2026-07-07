import type { ErrorRequestHandler } from "express";
import { env } from "@/config/env";
import { AppError } from "@/utils/AppError";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const message =
    err instanceof AppError
      ? err.message
      : env.NODE_ENV === "production"
        ? "Internal server error"
        : err.message;

  if (env.NODE_ENV === "development") {
    console.error(err);
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};
