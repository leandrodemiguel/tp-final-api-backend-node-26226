import { Router } from "express";
import { login, registro } from "../controllers/autenticacion.controlador.js";

const router = Router();

// Registro de usuarios
router.post("/registro", registro);

// Inicio de sesión
router.post("/login", login);

export default router;