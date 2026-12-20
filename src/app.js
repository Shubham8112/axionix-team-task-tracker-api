
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import authRoutes from "./routes/auth.routes.js";
import projectRoutes from "./routes/project.routes.js";

const app = express();

// Security middleware
app.use(helmet());

// Enable CORS
app.use(cors());

// Parse incoming JSON requests
app.use(express.json());

// Log HTTP requests
app.use(morgan("dev"));

// Health check route
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Axionix Task Tracker API is running",
  });
});

app.use("/auth", authRoutes);

app.use("/projects", projectRoutes);
export default app;
