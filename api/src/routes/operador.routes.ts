import { Router } from "express";
import { operadorController } from "../controllers/operador.controller";
import { verificarAcceso } from "../middlewares/authorization";

const router = Router();


router.get("/estudiantes", verificarAcceso(["ADMIN", "OPERADOR"]), operadorController.getEstudiantesPorSede);
router.post("/estudiantes", verificarAcceso(["ADMIN", "OPERADOR"]), operadorController.createEstudiante);
router.put("/estudiantes/:id", verificarAcceso(["ADMIN", "OPERADOR"]), operadorController.updateEstudiante);
router.delete("/estudiantes/:id", verificarAcceso(["ADMIN", "OPERADOR"]), operadorController.deleteEstudiante);
router.get("/mi-sede", verificarAcceso(["ADMIN", "OPERADOR"]), operadorController.getMiSede);

export default router;