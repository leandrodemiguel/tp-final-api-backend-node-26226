import { listar_todas_las_categorias, buscar_una_categoria } from "../services/categorias.servicios.js";

export const obtener_categorias = async (req, res) => {
    try {
        const categorias = await listar_todas_las_categorias();

        res.json(categorias);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Error al obtener las categorías",
        });
    }
};

export const obtener_categoria = async (req, res) => {
    try {
        const categoria = await buscar_una_categoria(req.params.id);

        if (!categoria) {
            return res.status(404).json({
                error: "Categoría no encontrada",
            });
        }

        res.json(categoria);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Error al obtener la categoría",
        });
    }
};
