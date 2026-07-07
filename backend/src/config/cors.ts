import type { CorsOptions } from "cors";
import { env } from "@/config/env";

export const corsOptions: CorsOptions = {
  origin: env.CORS_ORIGIN,
  credentials: true,
};
