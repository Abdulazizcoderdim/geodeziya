import surveyModel, { ISurvey } from "@/models/survey.model";
import { Request, Response } from "express";
import { ChartService } from "../services/chart.service";

const chartService = new ChartService();

export class SurveyController {
  // Yangi survey yaratish
  async createSurvey(req: Request, res: Response) {
    try {
      const surveyData: ISurvey = req.body;

      // Grafikni generatsiya qilish
      const chartUrl = await chartService.generateChart(
        surveyData.points,
        surveyData.projectName
      );

      // Survey yaratish
      const survey = new surveyModel({
        ...surveyData,
        chartImageUrl: chartUrl,
      });

      await survey.save();

      res.status(201).json({
        success: true,
        message: "Survey muvaffaqiyatli yaratildi",
        data: survey,
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Survey yaratishda xatolik",
        error: error.message,
      });
    }
  }

  // Barcha surveylarni olish
  async getAllSurveys(req: Request, res: Response) {
    try {
      const surveys = await surveyModel.find().sort({ createdAt: -1 });

      res.status(200).json({
        success: true,
        count: surveys.length,
        data: surveys,
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Surveylarni olishda xatolik",
        error: error.message,
      });
    }
  }

  // Bitta surveyni ID bo'yicha olish
  async getSurveyById(req: Request, res: Response) {
    try {
      const survey = await surveyModel.findById(req.params.id);

      if (!survey) {
        return res.status(404).json({
          success: false,
          message: "Survey topilmadi",
        });
      }

      res.status(200).json({
        success: true,
        data: survey,
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Survey olishda xatolik",
        error: error.message,
      });
    }
  }

  // Surveyni yangilash
  async updateSurvey(req: Request, res: Response) {
    try {
      const surveyData = req.body;

      // Agar nuqtalar o'zgargan bo'lsa, grafikni qayta generatsiya qilish
      if (surveyData.points && surveyData.points.length > 0) {
        const chartUrl = await chartService.generateChart(
          surveyData.points,
          surveyData.projectName
        );
        surveyData.chartImageUrl = chartUrl;
      }

      const survey = await surveyModel.findByIdAndUpdate(
        req.params.id,
        surveyData,
        {
          new: true,
          runValidators: true,
        }
      );

      if (!survey) {
        return res.status(404).json({
          success: false,
          message: "Survey topilmadi",
        });
      }

      res.status(200).json({
        success: true,
        message: "Survey muvaffaqiyatli yangilandi",
        data: survey,
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Survey yangilashda xatolik",
        error: error.message,
      });
    }
  }

  // Surveyni o'chirish
  async deleteSurvey(req: Request, res: Response) {
    try {
      const survey = await surveyModel.findByIdAndDelete(req.params.id);

      if (!survey) {
        return res.status(404).json({
          success: false,
          message: "Survey topilmadi",
        });
      }

      res.status(200).json({
        success: true,
        message: "Survey muvaffaqiyatli o'chirildi",
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "Survey o'chirishda xatolik",
        error: error.message,
      });
    }
  }
}
