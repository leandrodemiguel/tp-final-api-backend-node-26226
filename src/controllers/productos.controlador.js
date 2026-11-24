import { listar_todos_los_productos, buscar_un_producto, crear_producto_nuevo, borrar_producto_existente } from "../services/productos.servicios.js";

export const obtener_productos = async (req, res) => {
  try { // usamos try y catch para atajar posibles errores
    const productos = await listar_todos_los_productos();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener productos" });
  }
};

export const obtener_producto = async (req, res) => {
  try {
    const producto = await buscar_un_producto(req.params.id);

    if (!producto) {
      return res.status(404).json({
        error: "Producto no encontrado",
      });
    }

    res.json(producto);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener producto" });
  }
};

export const guardar_producto_nuevo = async (req, res) => {
  try {
    const { nombre, precio } = req.body ?? {};

    if (
      typeof nombre !== "string" ||
      !nombre.trim() ||
      typeof precio !== "number" ||
      precio <= 0
    ) {
      return res.status(400).json({
        error: "Se necesitan un nombre y un precio válidos para registrar un nuevo producto",
      });
    }

    const producto = await crear_producto_nuevo({ nombre, precio });
    res.status(201).json(producto);

  } catch (error) {
    res.status(500).json({
      error: "Error al crear producto",
    });
  }
};

export const borrar_producto_existente_id = async (req, res) => {
  try {
    const producto = await borrar_producto_existente(req.params.id);

    if (!producto) {
      return res.status(404).json({
        error: "Producto no encontrado",
      });
    }

    res.json({
      message: "Producto eliminado correctamente",
      producto,
    });
  } catch (error) {
    res.status(500).json({
      error: "Error al eliminar el producto",
    });
  }
};