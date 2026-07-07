import type { Request, Response } from "express";
import { ApiResponse } from "@/utils/ApiResponse";

export const healthCheck = (_req: Request, res: Response): Response => {
  return ApiResponse.success(res, "Backend Running");
};
