import { Router } from "express";
import { healthCheck } from "@/controllers/health.controller";
import { asyncHandler } from "@/middleware/asyncHandler";

const router = Router();

router.get("/health", asyncHandler(healthCheck));

export default router;
