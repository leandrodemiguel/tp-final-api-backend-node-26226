import { Router } from "express";
import { obtener_productos, obtener_producto, guardar_producto_nuevo, borrar_producto_existente_id } from "../controllers/productos.controlador.js";
// import { verifyToken } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", obtener_productos);
router.get("/:id", obtener_producto);
router.post("/", guardar_producto_nuevo); // router.post("/", verifyToken, guardar_producto_nuevo);
router.delete("/:id", borrar_producto_existente_id); // router.delete("/:id", verifyToken, removeBookById);

export default router;