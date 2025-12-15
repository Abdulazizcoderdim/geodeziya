import { Router } from "express";
import { ExportController } from "../controllers/export.controller";

const router = Router();
const controller = new ExportController();

router.get("/export/pdf/:id", controller.exportPDF);
router.get("/export/csv/:id", controller.exportCSV);
router.get("/export/dxf/:id", controller.exportDXF);

export default router;
