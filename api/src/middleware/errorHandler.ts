import { NextFunction, Request, Response } from "express";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error("Error:", err);

  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      message: "Validatsiya xatosi",
      error: err.message,
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Noto'g'ri ID format",
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "Bu loyiha raqami allaqachon mavjud",
    });
  }

  res.status(500).json({
    success: false,
    message: "Server xatosi",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
};
