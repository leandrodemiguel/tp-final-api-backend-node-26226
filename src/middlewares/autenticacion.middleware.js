import jwt from "jsonwebtoken";

export const verificarToken = (req, res, next) => {
  const authorization = req.headers.authorization; // Cabecera que trae el "Bearer Token".

  if (!authorization?.startsWith("Bearer ")) { // Vemos si la auth empieza con "Bearer".
    return res.status(401).json({
      error: "Token requerido",
    });
  }

  const token = authorization.split(" ")[1]; // Separamos el "Bearer " del Token y nos quedamos con este último.

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET); // Verifico el token con el secreto. También revisda que no esté vencido.
    next(); // Dejamos que la petición siga porque el JWT es válido.
  } catch (error) { // Si el JWT es inválido le mostramos este mensaje.
    return res.status(403).json({
      error: "Token inválido o vencido",
    });
  }
};