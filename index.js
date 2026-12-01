import express from "express";
import cors from "cors";

import ruteadorProductos from "./src/routes/productos.rutas.js"; // Le podemos poner el nombre que queramos porque en las rutas hicimos una exportación por default.
import ruteadorAutenticacion from "./src/routes/autenticacion.rutas.js";
import ruteadorCategorias from "./src/routes/categorias.rutas.js";

const app = express();

app.use(cors());
app.use(express.json()); // En reemplazo de "body-parser". Absolutamente necesario para que ande el POST de nuevo producto.

app.get("/", (req, res) => {
  res.json({ message: "API funcionando!" });
});

app.use("/api/productos", ruteadorProductos); // Ruta de productos
app.use("/api/categorias", ruteadorCategorias); // Ruta de categorías. Podemos ver las categorías almacenadas en Firestore
app.use("/api/auth", ruteadorAutenticacion); // Ruta para el login

const PORT = process.env.PORT || 3000; // Mejora para puerto automático de Vercel

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});