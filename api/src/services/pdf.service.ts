import { ISurvey } from "@/models/survey.model";
import axios from "axios";
import PDFDocument from "pdfkit";

export class PDFService {
  async generatePDF(survey: ISurvey): Promise<Buffer> {
    return new Promise(async (resolve, reject) => {
      try {
        const doc = new PDFDocument({ size: "A4", margin: 50 });
        const chunks: Buffer[] = [];

        doc.on("data", (chunk) => chunks.push(chunk));
        doc.on("end", () => resolve(Buffer.concat(chunks)));

        // Header
        doc.fontSize(20).font("Helvetica-Bold").text("GEODEZIYA HISOBOT", {
          align: "center",
        });
        doc.moveDown(0.5);

        // Project info
        doc.fontSize(12).font("Helvetica");
        doc.text(`Loyiha nomi: ${survey.projectName}`);
        doc.text(`Loyiha raqami: ${survey.projectNumber}`);
        doc.text(
          `O'lchov sanasi: ${survey.surveyDate.toLocaleDateString("uz-UZ")}`
        );
        doc.text(`Geodezchi: ${survey.surveyor}`);
        if (survey.location) doc.text(`Joylashuv: ${survey.location}`);
        doc.moveDown();

        // Statistics
        if (survey.statistics) {
          doc.fontSize(14).font("Helvetica-Bold").text("Statistika:");
          doc.fontSize(11).font("Helvetica");
          doc.text(`Minimal balandlik: ${survey.statistics.minZ.toFixed(3)} m`);
          doc.text(
            `Maksimal balandlik: ${survey.statistics.maxZ.toFixed(3)} m`
          );
          doc.text(
            `O'rtacha balandlik: ${survey.statistics.avgZ.toFixed(3)} m`
          );
          doc.text(
            `Umumiy kovlash: ${Math.abs(survey.statistics.totalCut).toFixed(
              3
            )} m³`
          );
          doc.text(
            `Umumiy ko'tarish: ${survey.statistics.totalFill.toFixed(3)} m³`
          );
          doc.moveDown();
        }

        // Table
        doc.fontSize(14).font("Helvetica-Bold").text("O'lchov ma'lumotlari:");
        doc.moveDown(0.5);

        // Table header
        const tableTop = doc.y;
        const colWidths = [40, 100, 100, 100, 100];
        const cols = ["PK", "X (m)", "Z Yer (m)", "Offset (m)", "Z Loyiha (m)"];

        doc.fontSize(10).font("Helvetica-Bold");
        let xPos = 50;
        cols.forEach((col, i) => {
          doc.text(col, xPos, tableTop, {
            width: colWidths[i],
            align: "center",
          });
          xPos += colWidths[i];
        });

        // Table rows
        doc.font("Helvetica");
        let yPos = tableTop + 20;
        survey.points.forEach((point, index) => {
          if (yPos > 700) {
            doc.addPage();
            yPos = 50;
          }

          xPos = 50;
          const rowData = [
            (index + 1).toString(),
            point.x.toFixed(2),
            point.z.toFixed(3),
            point.offset.toFixed(3),
            point.designZ.toFixed(3),
          ];

          rowData.forEach((data, i) => {
            doc.text(data, xPos, yPos, {
              width: colWidths[i],
              align: "center",
            });
            xPos += colWidths[i];
          });

          yPos += 20;
        });

        // Add chart image if available
        if (survey.chartImageUrl) {
          const imageUrl = survey.chartImageUrl;

          const response = await axios.get(imageUrl, {
            responseType: "arraybuffer",
          });

          const imgBuffer = Buffer.from(response.data, "binary");

          doc.addPage();
          doc
            .fontSize(14)
            .font("Helvetica-Bold")
            .text("Profil grafigi:", { align: "center" });
          doc.moveDown();

          doc.image(imgBuffer, 50, doc.y, {
            fit: [500, 400],
            align: "center",
          });
        }

        // Footer
        doc
          .fontSize(8)
          .text(
            `Yaratilgan sana: ${new Date().toLocaleString("uz-UZ")}`,
            50,
            doc.page.height - 50,
            { align: "center" }
          );

        doc.end();
      } catch (error) {
        reject(error);
      }
    });
  }
}
