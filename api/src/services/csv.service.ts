import { ISurvey } from "@/models/survey.model";
import { createObjectCsvWriter } from "csv-writer";
import * as fs from "fs";
import * as path from "path";

export class CSVService {
  async generateCSV(survey: ISurvey): Promise<string> {
    const fileName = `survey_${survey.projectNumber}_${Date.now()}.csv`;
    const filePath = path.join(__dirname, "../../temp", fileName);

    // Temp papkani yaratish
    const tempDir = path.join(__dirname, "../../temp");
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }

    const csvWriter = createObjectCsvWriter({
      path: filePath,
      header: [
        { id: "pk", title: "PK" },
        { id: "x", title: "X (m)" },
        { id: "z", title: "Z Yer (m)" },
        { id: "offset", title: "Offset (m)" },
        { id: "designZ", title: "Z Loyiha (m)" },
        { id: "cutFill", title: "Kovlash/Ko'tarish" },
      ],
    });

    const records = survey.points.map((point, index) => ({
      pk: index + 1,
      x: point.x.toFixed(2),
      z: point.z.toFixed(3),
      offset: point.offset.toFixed(3),
      designZ: point.designZ.toFixed(3),
      cutFill: point.offset < 0 ? "Kovlash" : "Ko'tarish",
    }));

    await csvWriter.writeRecords(records);
    return filePath;
  }
}
