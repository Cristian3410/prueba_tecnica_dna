import { Router } from "express";
import { adminController } from "../controllers/admin.controller";
import { verificarAcceso } from "../middlewares/authorization";

const router = Router();


router.get("/users", verificarAcceso(["ADMIN"]), adminController.getAllUsers);
router.get("/sedes", verificarAcceso(["ADMIN", "OPERADOR"]), adminController.getAllSedes);
router.post("/sedes", verificarAcceso(["ADMIN"]), adminController.createSede);

export default router;