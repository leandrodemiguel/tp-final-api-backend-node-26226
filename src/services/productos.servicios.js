import { todos_los_productos, producto_por_id, crear_producto, actualizar_producto, borrar_producto } from "../models/productos.modelo.js";

export const listar_todos_los_productos = async (categoriaId) => {
    return await todos_los_productos(categoriaId);
};

export const buscar_un_producto = async (id) => {
  return await producto_por_id(id);
};

export const crear_producto_nuevo = async (data) => {
  return await crear_producto(data);
};

export const actualizar_producto_existente = async (id, data) => {
    return await actualizar_producto(id, data);
};

export const borrar_producto_existente = async (id) => {
  return await borrar_producto(id);
};