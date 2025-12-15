import { SurveyController } from "@/controllers/survey.controller";
import { validateSurvey } from "@/middleware/validator";
import { Router } from "express";

const router = Router();
const controller = new SurveyController();

router.post("/surveys", validateSurvey, controller.createSurvey);
router.get("/surveys", controller.getAllSurveys);
router.get("/surveys/:id", controller.getSurveyById);
router.put("/surveys/:id", validateSurvey, controller.updateSurvey);
router.delete("/surveys/:id", controller.deleteSurvey);

export default router;
