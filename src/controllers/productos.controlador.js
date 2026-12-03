import { listar_todos_los_productos, buscar_un_producto, crear_producto_nuevo, actualizar_producto_existente, borrar_producto_existente } from "../services/productos.servicios.js";
import { buscar_una_categoria, listar_todas_las_categorias } from "../services/categorias.servicios.js";

export const obtener_productos = async (req, res) => {
    try { // usamos try y catch para atajar posibles errores
        const productos = await listar_todos_los_productos(
            req.query.categoriaId, // permite acceder a los parámetros que vienen en la URL después del signo '?'.
        );

        const categorias = await listar_todas_las_categorias();

        const productos_con_categoria = productos.map((producto) => {
            const categoria = categorias.find(
                (item) => item.id === producto.categoriaId,
            );

            return {
                ...producto,
                categoria: categoria ? categoria.nombre : null,
            };
        });

        res.json(productos_con_categoria);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener productos" });
    }
    /*
      Obtenemos los productos, manteniendo el filtro por categoriaId que ya implementamos.
      Obtenemos todas las categorías.
      Recorremos los productos con .map().
      Buscamos la categoría cuyo id coincide con el categoriaId del producto.
      Agregamos la propiedad categoria con el nombre correspondiente.
    */
};

export const obtener_producto = async (req, res) => {
    try {
        const producto = await buscar_un_producto(req.params.id);

        if (!producto) { // Si no hay documento con el ID hacemos...
            return res.status(404).json({
                error: "Producto no encontrado",
            });
        }

        const categoria = await buscar_una_categoria(
            producto.categoriaId,
        );

        const producto_con_categoria = {
            ...producto,
            categoria: categoria ? categoria.nombre : null,
        };

        res.json(producto_con_categoria);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener producto" });
    }
};

export const guardar_producto_nuevo = async (req, res) => {
    try {
        const { nombre, precio, categoriaId } = req.body ?? {}; // "?? {}" sirve para que si el usuario manda un POST vacío o con errores creo un objeto vacío y evito el error. Incorporamos las categorías

        if (
            // validaciones. Comprobamos que:
            // * el nombre y el "categoriaId" sean un strings.
            // * el nombre y el "categoriaId" no estén vacíos ni contengan solamente espacios.
            // * el precio sea un número.
            // * el precio sea mayor que cero.
            typeof nombre !== "string" ||
            !nombre.trim() || // Sacamos blancos extra
            typeof precio !== "number" ||
            precio <= 0 ||
            typeof categoriaId !== "string" ||
            !categoriaId.trim()
        ) {
            return res.status(400).json({
                error: "Se necesitan un nombre, un precio y una categoría válidos para registrar un nuevo producto",
            });
        }

        const categoria1 = await buscar_una_categoria(categoriaId.trim());

        if (!categoria1) {
            return res.status(400).json({
                error: "La categoría indicada no existe",
            });
        }


        const producto = await crear_producto_nuevo({
            nombre: nombre.trim(), // Solo pasamos los datos que necesitamos. Si el usuario mandó mas datos, los ignoramos (por seguridad)
            precio,
            categoriaId,
        });

        const categoria2 = await buscar_una_categoria(producto.categoriaId);

        const producto_con_categoria = {
            ...producto,
            categoria: categoria2 ? categoria2.nombre : null,
        };

        res.status(201).json(producto_con_categoria);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Error al crear producto",
        });
    }
};

export const actualizar_producto_existente_id = async (req, res) => {
    try {
        const { nombre, precio, categoriaId } = req.body ?? {}; // Como en la función anterior, usamos '?? {}' para evitar problemas si el cuerpo viene vacío o no está definido.

        if (
            typeof nombre !== "string" ||
            !nombre.trim() ||
            typeof precio !== "number" ||
            precio <= 0 ||
            typeof categoriaId !== "string" ||
            !categoriaId.trim()
        ) {
            return res.status(400).json({
                error: "Se necesitan un nombre, un precio y una categoría válidos para actualizar el producto",
            });
        }

        const categoria1 = await buscar_una_categoria(categoriaId.trim());

        if (!categoria1) {
            return res.status(400).json({
                error: "La categoría indicada no existe",
            });
        }

        const producto = await actualizar_producto_existente( // Llamamos al servicio.
            req.params.id,
            {
                nombre: nombre.trim(), // Guardamos el nombre sin espacios innecesarios al principio o al final.
                precio,
                categoriaId: categoria1.id,
            }
        );

        if (!producto) { // Comprobamos si existe el producto.
            return res.status(404).json({
                error: "Producto no encontrado",
            });
        }

        const categoria2 = await buscar_una_categoria(producto.categoriaId);

        const producto_con_categoria = {
            ...producto,
            categoria: categoria2 ? categoria2.nombre : null,
        };

        res.json(producto_con_categoria); // Devolvemos el producto actualizado.

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Error al actualizar el producto",
            // Como en la función anterior, si ocurre un problema durante la operación, devolvemos un error 500.
        });
    }
    // Acá usamos PUT y no PATCH, con lo que voy a pedir al usuario que me mande todos los datos del producto y no una parte.
    // Esto es por diseño, aunque luego usemos "updateDoc" para modificar los campos.
};

export const borrar_producto_existente_id = async (req, res) => {
    try {
        const producto = await borrar_producto_existente(req.params.id);

        if (!producto) {
            return res.status(404).json({
                error: "Producto no encontrado",
            });
        }

        // Buscamos la categoría del producto eliminado.
        const categoria = await buscar_una_categoria(
            producto.categoriaId
        );

        // Agregamos el nombre de la categoría al producto.
        const producto_con_categoria = {
            ...producto,
            categoria: categoria ? categoria.nombre : null,
        };

        res.json({
            message: "Producto eliminado correctamente",
            producto: producto_con_categoria,
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Error al eliminar el producto",
        });
    }
};
