import { Router } from "express";
import { login } from "../controllers/autenticacion.controlador.js";

const router = Router();

router.post("/login", login);

export default router;