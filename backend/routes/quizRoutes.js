
import express from "express";
import protect from "../middleware/authMiddleware.js";
import {getResults} from "../controllers/quizController.js";
const router=express.Router();
router.get("/results",protect,getResults);
export default router;
