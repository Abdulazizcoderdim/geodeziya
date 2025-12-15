import { ChartConfiguration } from "chart.js";
import { ChartJSNodeCanvas } from "chartjs-node-canvas";
import cloudinary from "../config/cloudinary";
import { SurveyPoint } from "../types";

export class ChartService {
  private width = 1600;
  private height = 900;
  private chartJSNodeCanvas: ChartJSNodeCanvas;

  constructor() {
    this.chartJSNodeCanvas = new ChartJSNodeCanvas({
      width: this.width,
      height: this.height,
      backgroundColour: "white",
    });
  }

  async generateChart(
    points: SurveyPoint[],
    projectName: string
  ): Promise<string> {
    const sortedPoints = [...points].sort((a, b) => a.x - b.x);
    const xValues = sortedPoints.map((p) => p.x.toFixed(2));
    const zValues = sortedPoints.map((p) => p.z);
    const designZValues = sortedPoints.map((p) => p.designZ);

    const configuration: ChartConfiguration = {
      type: "line",
      data: {
        labels: xValues,
        datasets: [
          {
            label: "Yer sathi balandligi (Z Yer)",
            data: zValues,
            borderColor: "#8B4513",
            backgroundColor: "rgba(139, 69, 19, 0.1)",
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointRadius: 5,
            pointHoverRadius: 7,
            pointBackgroundColor: "#8B4513",
          },
          {
            label: "Loyiha balandligi (Z Loyiha)",
            data: designZValues,
            borderColor: "#2563EB",
            backgroundColor: "rgba(37, 99, 235, 0.1)",
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointRadius: 5,
            pointHoverRadius: 7,
            pointBackgroundColor: "#2563EB",
            borderDash: [5, 5],
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: `Geodeziya profili - ${projectName}`,
            font: { size: 24, weight: "bold" },
            padding: 20,
          },
          legend: {
            display: true,
            position: "top",
            labels: { font: { size: 14 }, padding: 15 },
          },
          tooltip: {
            enabled: true,
            callbacks: {
              label: (context) => {
                const label = context.dataset.label || "";
                const value = context.parsed?.y?.toFixed(3) || "";
                return `${label}: ${value} m`;
              },
            },
          },
        },
        scales: {
          x: {
            title: {
              display: true,
              text: "Masofa (m)",
              font: { size: 16, weight: "bold" },
            },
            grid: { display: true, color: "rgba(0, 0, 0, 0.1)" },
          },
          y: {
            title: {
              display: true,
              text: "Balandlik (m)",
              font: { size: 16, weight: "bold" },
            },
            grid: { display: true, color: "rgba(0, 0, 0, 0.1)" },
          },
        },
      },
    };

    const imageBuffer = await this.chartJSNodeCanvas.renderToBuffer(
      configuration
    );

    // Cloudinary ga yuklash
    return new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: "survey-charts",
            format: "png",
            transformation: [{ quality: "auto:best" }],
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result!.secure_url);
          }
        )
        .end(imageBuffer);
    });
  }
}
