import cors from "cors";
import express, { Application, Request, Response } from "express";
import helmet from "helmet";
import { connectDB } from "./config/database";
import { config } from "./config/env";
import exportRoutes from "./routes/export.routes";
import surveyRoutes from "./routes/survey.routes";

const app: Application = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
connectDB();

// Routes
app.get("/", (_, res: Response) => {
  res.json({
    message: "Survey Backend API",
    version: "1.0.0",
    endpoints: {
      surveys: "/api/surveys",
      export: "/api/export",
    },
  });
});

app.use("/api", surveyRoutes);
app.use("/api", exportRoutes);

// Error handling middleware
app.use((err: any, req: Request, res: Response, next: any) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Serverda xatolik yuz berdi",
    error: config.nodeEnv === "development" ? err.message : undefined,
  });
});

// 404 handler
app.use((_, res: Response) => {
  res.status(404).json({
    success: false,
    message: "Endpoint topilmadi",
  });
});

const PORT = config.port;

app.listen(PORT, () => {
  console.log(`🚀 Server ${PORT} portda ishlamoqda`);
  console.log(`📊 API: http://localhost:${PORT}/api`);
});

export default app;
