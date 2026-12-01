import { todas_las_categorias, categoria_por_id } from "../models/categorias.modelo.js";

export const listar_todas_las_categorias = async () => {
    return await todas_las_categorias();
};

export const buscar_una_categoria = async (id) => {
    return await categoria_por_id(id);
};
