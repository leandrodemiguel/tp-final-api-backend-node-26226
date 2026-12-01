import { listar_todos_los_productos, buscar_un_producto, crear_producto_nuevo, actualizar_producto_existente, borrar_producto_existente } from "../services/productos.servicios.js";
import { buscar_una_categoria } from "../services/categorias.servicios.js";

export const obtener_productos = async (req, res) => {
    try { // usamos try y catch para atajar posibles errores
        const categoriaId = req.query.categoriaId; // permite acceder a los parámetros que vienen en la URL después del signo '?'.
        const productos = await listar_todos_los_productos(categoriaId);
        res.json(productos);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: "Error al obtener productos",
        });
    }
};

export const obtener_producto = async (req, res) => {
  try {
    const producto = await buscar_un_producto(req.params.id);

    if (!producto) { // Si no hay documento con el ID hacemos...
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

        const categoria = await buscar_una_categoria(categoriaId.trim());

        if (!categoria) {
            return res.status(400).json({
                error: "La categoría indicada no existe",
            });
        }

        const producto = await crear_producto_nuevo({ // Solo pasamos los datos que necesitamos. Si el usuario mandó mas datos, los ignoramos (por seguridad)
            nombre: nombre.trim(),
            precio,
            categoriaId: categoria.id,
        });

        res.status(201).json(producto);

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

        const categoria = await buscar_una_categoria(categoriaId.trim());

        if (!categoria) {
            return res.status(400).json({
                error: "La categoría indicada no existe",
            });
        }

        const producto = await actualizar_producto_existente( // Llamamos al servicio.
            req.params.id,
            {
                nombre: nombre.trim(), // Guardamos el nombre sin espacios innecesarios al principio o al final.
                precio,
                categoriaId: categoria.id,
            }
        );

        if (!producto) { // Comprobamos si existe el producto.
            return res.status(404).json({
                error: "Producto no encontrado",
            });
        }

        res.json(producto); // Devolvemos el producto actualizado.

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

    if (!producto) { // Si el producto no existe o está mal el ID lanzamos un error
      return res.status(404).json({
        error: "Producto no encontrado",
      });
    }

    res.json({ // Si el ID está disponible, le damos al usuario un mensaje de ok + la info del producto eliminado
      message: "Producto eliminado correctamente",
      producto,
    });
  } catch (error) { // Si hay un error, lanzamos el siguiente mensaje
    res.status(500).json({
      error: "Error al eliminar el producto",
    });
  }
};