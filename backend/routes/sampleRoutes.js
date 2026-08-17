
import { Router } from "express";
const router = Router();
import { getSample } from "../controllers/sampleController.js";

router.get("/", getSample);

export default router;
