import mongoose, { Document, Schema } from "mongoose";

interface ISurveyPoint {
  x: number;
  z: number;
  offset: number;
  designZ: number;
}

export interface ISurvey extends Document {
  projectName: string;
  projectNumber: string;
  surveyDate: Date;
  surveyor: string;
  location?: string;
  description?: string;
  points: ISurveyPoint[];
  chartImageUrl?: string;
  statistics?: {
    minZ: number;
    maxZ: number;
    avgZ: number;
    totalCut: number; // Umumiy kovlash hajmi
    totalFill: number; // Umumiy ko'tarish hajmi
  };
}

const SurveyPointSchema = new Schema({
  x: { type: Number, required: true },
  z: { type: Number, required: true },
  offset: { type: Number, required: true },
  designZ: { type: Number, required: true },
});

const SurveySchema = new Schema<ISurvey>(
  {
    projectName: { type: String, required: true },
    projectNumber: { type: String, required: true, unique: true },
    surveyDate: { type: Date, default: Date.now },
    surveyor: { type: String, required: true },
    location: { type: String },
    description: { type: String },
    points: [SurveyPointSchema],
    chartImageUrl: { type: String },
    statistics: {
      minZ: Number,
      maxZ: Number,
      avgZ: Number,
      totalCut: Number,
      totalFill: Number,
    },
  },
  { timestamps: true }
);

// Statistikani avtomatik hisoblash
SurveySchema.pre("save", function () {
  if (this.points && this.points.length > 0) {
    const zValues = this.points.map((p) => p.z);
    const offsets = this.points.map((p) => p.offset);

    this.statistics = {
      minZ: Math.min(...zValues),
      maxZ: Math.max(...zValues),
      avgZ: zValues.reduce((a, b) => a + b, 0) / zValues.length,
      totalCut: offsets.filter((o) => o < 0).reduce((a, b) => a + b, 0),
      totalFill: offsets.filter((o) => o > 0).reduce((a, b) => a + b, 0),
    };
  }
});

export default mongoose.model<ISurvey>("Survey", SurveySchema);
