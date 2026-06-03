import express from "express";
import { chatWithAI } from "../controller/ai.controller.js";

const router = express.Router();

router.post("/chat", chatWithAI);

export default router;