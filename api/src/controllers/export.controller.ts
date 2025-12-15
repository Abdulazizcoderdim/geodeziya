import surveyModel from "@/models/survey.model";
import { CSVService } from "@/services/csv.service";
import { DXFService } from "@/services/dxf.service";
import { PDFService } from "@/services/pdf.service";
import { Logger } from "@/utils/logger";
import { Request, Response } from "express";
import * as fs from "fs";

const pdfService = new PDFService();
const csvService = new CSVService();
const dxfService = new DXFService();

export class ExportController {
  // PDF export
  async exportPDF(req: Request, res: Response) {
    try {
      const survey = await surveyModel.findById(req.params.id);

      if (!survey) {
        return res.status(404).json({
          success: false,
          message: "Survey topilmadi",
        });
      }

      const pdfBuffer = await pdfService.generatePDF(survey);

      res.setHeader("Content-Type", "application/pdf");
      res.setHeader(
        "Content-Disposition",
        `attachment; filename=survey_${survey.projectNumber}.pdf`
      );
      res.send(pdfBuffer);
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "PDF yaratishda xatolik",
        error: error.message,
      });
      Logger.error("PDF yaratishda xatolik", error);
    }
  }

  // CSV export
  async exportCSV(req: Request, res: Response) {
    try {
      const survey = await surveyModel.findById(req.params.id);

      if (!survey) {
        return res.status(404).json({
          success: false,
          message: "Survey topilmadi",
        });
      }

      const csvPath = await csvService.generateCSV(survey);

      res.download(csvPath, `survey_${survey.projectNumber}.csv`, (err) => {
        if (err) {
          console.error("CSV yuklashda xatolik:", err);
        }
        // Faylni o'chirish
        fs.unlinkSync(csvPath);
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "CSV yaratishda xatolik",
        error: error.message,
      });
    }
  }

  // DXF export
  async exportDXF(req: Request, res: Response) {
    try {
      const survey = await surveyModel.findById(req.params.id);

      if (!survey) {
        return res.status(404).json({
          success: false,
          message: "Survey topilmadi",
        });
      }

      const dxfPath = await dxfService.generateDXF(survey);

      res.download(dxfPath, `survey_${survey.projectNumber}.dxf`, (err) => {
        if (err) {
          console.error("DXF yuklashda xatolik:", err);
        }
        // Faylni o'chirish
        fs.unlinkSync(dxfPath);
      });
    } catch (error: any) {
      res.status(500).json({
        success: false,
        message: "DXF yaratishda xatolik",
        error: error.message,
      });
    }
  }
}
