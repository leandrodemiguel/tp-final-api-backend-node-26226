import express from "express";
import cors from "cors";

import ruteadorProductos from "./src/routes/productos.rutas.js"; // Le podemos poner el nombre que queramos porque en las rutas hicimos una exportación por default.
// import authRouter from "./src/routes/auth.router.js";

const app = express();

app.use(cors());
app.use(express.json()); // en reemplazo de "body-parser"

app.get("/", (req, res) => {
  res.json({ message: "API funcionando!" });
});

app.use("/api/productos", ruteadorProductos);
// app.use("/api/auth", authRouter);

const PORT = 3000; // ver en el video de deploy que el profe introdujo una mejora acá qeu sirve para Vercel

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});