import type { Response } from "express";

interface ApiResponseBody<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}

export class ApiResponse {
  static success<T>(
    res: Response,
    message: string,
    data?: T,
    statusCode = 200,
  ): Response {
    const body: ApiResponseBody<T> = {
      success: true,
      message,
    };

    if (data !== undefined) {
      body.data = data;
    }

    return res.status(statusCode).json(body);
  }

  static error(
    res: Response,
    message: string,
    statusCode = 500,
  ): Response {
    return res.status(statusCode).json({
      success: false,
      message,
    });
  }
}
