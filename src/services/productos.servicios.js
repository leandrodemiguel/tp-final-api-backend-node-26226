import { todos_los_productos, producto_por_id, crear_producto, borrar_producto } from "../models/productos.modelo.js";

export const listar_todos_los_productos = async () => {
  return await todos_los_productos();
};

export const buscar_un_producto = async (id) => {
  return await producto_por_id(id);
};

export const crear_producto_nuevo = async (data) => {
  return await crear_producto(data);
};

export const borrar_producto_existente = async (id) => {
  return await borrar_producto(id);
};