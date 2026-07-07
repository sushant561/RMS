import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import compression from "compression";
import { corsOptions } from "@/config/cors";
import { env } from "@/config/env";
import routes from "@/routes";
import { notFound } from "@/middleware/notFound";
import { errorHandler } from "@/middleware/errorHandler";

const app = express();

app.use(helmet());
app.use(cors(corsOptions));
app.use(compression());
app.use(morgan(env.NODE_ENV === "development" ? "dev" : "combined"));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

export default app;
