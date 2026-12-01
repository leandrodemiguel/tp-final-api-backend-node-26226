import { usuarios_por_email, crear_usuario } from "../models/usuarios.modelo.js";

export const buscar_usuario_por_email = async (email) => {
    return await usuarios_por_email(email);
};

export const crear_usuario_nuevo = async (data) => {
    return await crear_usuario(data);
};
