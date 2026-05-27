import { Router } from "express";
import { authController } from "../controllers/authentication.controller";
import { sedesController } from "../controllers/sedes.controller";
import { soloPublico, verificarAcceso } from "../middlewares/authorization";

const router = Router();

router.post("/register", authController.register);

router.post("/login", soloPublico, authController.login);

router.get("/sedes", soloPublico, sedesController.getSedes);

router.post("/logout", authController.logout);


router.get("/me", verificarAcceso([]), authController.getMe);

export default router;