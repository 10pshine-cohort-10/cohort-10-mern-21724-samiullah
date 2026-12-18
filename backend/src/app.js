import dotenv from "dotenv";
dotenv.config();
import express from "express";
import customError from "./utils/customError.js";
import globalErrorHandler from "./middleware/globalErrorHandler.js";
import { testDbConnection } from "./config/db.js";
import logger from "./config/logger.js";
import authRoutes from "./routes/authRoutes.js";
import pinoHttp from "pino-http";
import noteRoutes from './routes/noteRoutes.js';

const app = express();

app.use(
  pinoHttp({
    logger,
    redact: ["req.headers.authorization", "req.body.password"],
  }),
);

try {
  await testDbConnection();
  logger.info("MySQL connected successfully");
} catch (error) {
  logger.error(`${error.message},Database connection failed`);
  process.exit(1);
}

if (!process.env.JWT_SECRET?.trim()) {
  throw new Error('JWT_SECRET is missing or blank');
}

app.use(express.json());

app.get("/", (req, res) => {
  return res.send("API running fine");
});


app.use("/api/auth", authRoutes);
app.use('/api/notes', noteRoutes);

app.use((req, res, next) => {
  const err = new customError(
    `Can't find ${req.originalUrl} on the server!`,
    404,
  );
  next(err);
});

app.use(globalErrorHandler);

export default app;
