import { ISurvey } from "@/models/survey.model";
import Drawing from "dxf-writer";
import * as fs from "fs";
import * as path from "path";

export class DXFService {
  async generateDXF(survey: ISurvey): Promise<string> {
    const fileName = `survey_${survey.projectNumber}_${Date.now()}.dxf`;
    const filePath = path.join(__dirname, "../../temp", fileName);

    const tempDir = path.join(__dirname, "../../temp");
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }

    const drawing = new Drawing();

    // DXF header ma'lumotlari
    drawing.addLayer("TERRAIN", Drawing.ACI.CYAN, "CONTINUOUS");
    drawing.addLayer("DESIGN", Drawing.ACI.BLUE, "DASHED");
    drawing.addLayer("ANNOTATIONS", Drawing.ACI.GREEN, "CONTINUOUS");
    drawing.addLayer("GRID", Drawing.ACI.MAGENTA, "CONTINUOUS");

    drawing.setActiveLayer("TERRAIN");

    // Scale parametrlari
    const scaleX = 100; // X o'qi bo'yicha masshtab
    const scaleY = 500; // Y o'qi bo'yicha masshtab

    const sortedPoints = [...survey.points].sort((a, b) => a.x - b.x);

    // Yer sathi chizig'i
    drawing.setActiveLayer("TERRAIN");
    for (let i = 0; i < sortedPoints.length - 1; i++) {
      const p1 = sortedPoints[i];
      const p2 = sortedPoints[i + 1];
      drawing.drawLine(
        p1.x * scaleX,
        p1.z * scaleY,
        p2.x * scaleX,
        p2.z * scaleY
      );
    }

    // Loyiha chizig'i
    drawing.setActiveLayer("DESIGN");
    for (let i = 0; i < sortedPoints.length - 1; i++) {
      const p1 = sortedPoints[i];
      const p2 = sortedPoints[i + 1];
      drawing.drawLine(
        p1.x * scaleX,
        p1.designZ * scaleY,
        p2.x * scaleX,
        p2.designZ * scaleY
      );
    }

    // Nuqtalar va yozuvlar
    drawing.setActiveLayer("ANNOTATIONS");
    sortedPoints.forEach((point, index) => {
      // Nuqta belgisi
      drawing.drawPoint(point.x * scaleX, point.z * scaleY);
      drawing.drawPoint(point.x * scaleX, point.designZ * scaleY);

      // PK raqami
      drawing.drawText(
        point.x * scaleX,
        point.z * scaleY + 5,
        5,
        0,
        `PK${index + 1}`
      );

      // Balandlik qiymatlari
      drawing.drawText(
        point.x * scaleX,
        point.z * scaleY - 10,
        3,
        0,
        `Z:${point.z.toFixed(2)}`
      );

      // Vertikal chiziq (ko'tarish/kovlash)
      if (Math.abs(point.offset) > 0.01) {
        drawing.drawLine(
          point.x * scaleX,
          point.z * scaleY,
          point.x * scaleX,
          point.designZ * scaleY
        );

        // Offset qiymati
        const midY = ((point.z + point.designZ) / 2) * scaleY;
        drawing.drawText(
          point.x * scaleX + 3,
          midY,
          2.5,
          0,
          `${point.offset > 0 ? "+" : ""}${point.offset.toFixed(2)}`
        );
      }
    });

    // Grid chizig'i
    drawing.setActiveLayer("GRID");
    const minZ = Math.min(...sortedPoints.map((p) => Math.min(p.z, p.designZ)));
    const maxZ = Math.max(...sortedPoints.map((p) => Math.max(p.z, p.designZ)));
    const minX = sortedPoints[0].x;
    const maxX = sortedPoints[sortedPoints.length - 1].x;

    // Gorizontal grid
    const gridStepY = 1; // 1 metr oraliq
    for (let z = Math.floor(minZ); z <= Math.ceil(maxZ); z += gridStepY) {
      drawing.drawLine(minX * scaleX, z * scaleY, maxX * scaleX, z * scaleY);
    }

    // DXF faylni saqlash
    fs.writeFileSync(filePath, drawing.toDxfString());
    return filePath;
  }
}
