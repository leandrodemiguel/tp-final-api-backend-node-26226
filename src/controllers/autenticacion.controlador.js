import jwt from "jsonwebtoken";
/*
Acá necesito 3 cosas:
1. email del usuario
2. contraseña
3. secreto con el que voy a firmar el jwt
*/

export const login = (req, res) => {
  const { email, password } = req.body ?? {};

  if (!email || !password) {
    return res.status(422).json({
      error: "Email y contraseña son obligatorios",
    });
  }

  if (
    email !== process.env.DEMO_EMAIL ||
    password !== process.env.DEMO_PASSWORD
  ) {
    return res.status(401).json({
      error: "Credenciales incorrectas",
    });
  }

  const token = jwt.sign({ email }, process.env.JWT_SECRET, { // Ojo acá! Nunca mandar el password!
    expiresIn: "1h",
  });

  res.json({ token });
};

// El que verifica que el usuario está usando el token que le dimos acá es nuestro middleware.