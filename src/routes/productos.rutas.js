import { Router } from "express";
import { obtener_productos, obtener_producto, guardar_producto_nuevo, borrar_producto_existente_id } from "../controllers/productos.controlador.js";
import { verificarToken } from "../middlewares/autenticacion.middleware.js";

const router = Router();

// rutas con método GET
router.get("/", obtener_productos);
router.get("/:id", obtener_producto);

// rutas con método POST
// router.post("/", guardar_producto_nuevo); // ruta SIN seguridad
router.post("/", verificarToken, guardar_producto_nuevo);

// rutas con método DELETE
// router.delete("/:id", borrar_producto_existente_id); // ruta SIN seguridad
router.delete("/:id", verificarToken, borrar_producto_existente_id);

export default router;