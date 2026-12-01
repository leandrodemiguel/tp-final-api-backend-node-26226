import { Router } from "express";

import { obtener_categorias, obtener_categoria } from "../controllers/categorias.controlador.js";

const router = Router();

router.get("/", obtener_categorias);
router.get("/:id", obtener_categoria);

export default router;
