
import express from "express";
import { create ,getProjects} from "../controllers/project.controller.js";
import authenticate from "../middlewares/auth.middleware.js";

const router = express.Router();

// Create a new project (login required)
router.post("/", authenticate, create);

router.get("/", authenticate, getProjects);

export default router;
