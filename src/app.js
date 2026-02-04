import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import healthRoutes from "./routes/health.js";
import authRoutes from "./routes/auth.js";
import protectedRoutes from "./routes/protected.js";

const app = express();

/**
 * Core security + app middleware
 */
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

/**
 * Basic rate limiting (adjust later per route if needed)
 */
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(limiter);

/**
 * Routes
 */
app.use("/health", healthRoutes);
app.use("/auth", authRoutes);
app.use("/protected", protectedRoutes);

/**
 * 404 handler
 */
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

export default app;
