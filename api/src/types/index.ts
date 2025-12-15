export interface SurveyPoint {
  x: number; // Masofa (m)
  z: number; // Yer balandligi (m)
  offset: number; // Kovlash/ko'tarish miqdori (m)
  designZ: number; // Loyiha balandligi (m)
}

export interface Survey {
  _id?: string;
  projectName: string;
  projectNumber: string;
  surveyDate: Date;
  surveyor: string;
  points: SurveyPoint[];
  chartImage?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ChartConfig {
  width: number;
  height: number;
  title: string;
  xAxisLabel: string;
  yAxisLabel: string;
  gridLines: boolean;
  showLegend: boolean;
}

export interface ExportOptions {
  format: "pdf" | "csv" | "dxf";
  includeChart: boolean;
  includeMetadata: boolean;
}
