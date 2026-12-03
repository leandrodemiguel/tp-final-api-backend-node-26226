import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

import {
    buscar_usuario_por_email,
    crear_usuario_nuevo,
} from "../services/usuarios.servicios.js";

export const registro = async (req, res) => {
    try {
        const { email, password } = req.body ?? {};

        // Validaciones.
        if (
            typeof email !== "string" ||
            !email.trim() ||
            typeof password !== "string" ||
            !password ||
            password.length < 6
        ) {
            return res.status(400).json({
                error: "Email y contraseña son obligatorios. La contraseña debe tener al menos 6 caracteres",
            });
        }

        // Comprobamos si el email ya está registrado.
        const usuario_existente = await buscar_usuario_por_email(email);

        if (usuario_existente) {
            return res.status(400).json({
                error: "El email ya se encuentra registrado",
            });
        }

        // Encriptamos la contraseña.
        const password_encriptada = await bcrypt.hash(password, 10); // Contraseña ingresada por el usuario. 10 son la cantidad de "pasadas" de bcryptjs

        // Creamos el usuario
        const usuario = await crear_usuario_nuevo({
            email,
            password: password_encriptada,
        });

        // Respondemos sin enviar la contraseña
        res.status(201).json({
            id: usuario.id,
            email: usuario.email,
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: "Error al registrar el usuario",
        });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body ?? {};

        if (
            typeof email !== "string" ||
            !email.trim() ||
            typeof password !== "string" ||
            !password
        ) {
            return res.status(400).json({
                error: "Email y contraseña son obligatorios",
            });
        }

        // Buscamos el usuario por su email
        const usuario = await buscar_usuario_por_email(email);

        if (!usuario) {
            return res.status(401).json({
                error: "Credenciales incorrectas",
            });
        }

        // Comparamos la contraseña ingresada con la encriptada.
        const password_valida = await bcrypt.compare(
            password,
            usuario.password
        ); // Acá no desencriptamos la contraseña guardada. bcryptjs compara la contraseña ingresada con el hash almacenado.

        if (!password_valida) {
            return res.status(401).json({
                error: "Credenciales incorrectas",
            });
        }

        // Generamos el JWT (como en el script previo a esta versión -ver mas abajo-)
        const token = jwt.sign(
            {
                id: usuario.id,
                email: usuario.email,
            },
            process.env.JWT_SECRET, // Ojo acá! Nunca mandar el password!
            {
                expiresIn: "1h",
            }
        );

        res.json({ token });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: "Error al iniciar sesión",
        });
    }
};

// Versión anterior de este script

/*
export const login = (req, res) => {

// Acá necesito 3 cosas:
// 1. email del usuario
// 2. contraseña
// 3. secreto con el que voy a firmar el jwt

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
*/