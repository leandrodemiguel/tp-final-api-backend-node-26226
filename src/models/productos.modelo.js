import { collection, getDocs, doc, getDoc, addDoc, deleteDoc, updateDoc, query, where } from "firebase/firestore";
import { db } from "../config/firebase.js";

const lista_de_productos = collection(db, "productos");

export const todos_los_productos = async (categoriaId) => {

    let consulta = lista_de_productos;

    if (categoriaId) {
        consulta = query(
            lista_de_productos,
            where("categoriaId", "==", categoriaId)
        ); // La ventaja acá es que el filtrado se realiza directamente en Firestore, en lugar de descargar todos los productos y filtrarlos después en JavaScript.
    }

    const snapshot = await getDocs(consulta); // Ejecutamos la consulta y recuperamos los resultados.

    return snapshot.docs.map((item) => ({
        // Creamos un array nuevo con todos los datos del producto
        id: item.id, // Además de los datos le sumamos que nos traiga el ID, en firebase el ID está separado del resto de los datos del documento.
        ...item.data(),
    }));
};


export const producto_por_id = async (id) => {
  const reference = doc(db, "productos", id); // Hace una referencia al documento con el ID solicitado
  const snapshot = await getDoc(reference); // Traigo un snapshot SOLO de ese documento (No de toda la base!)

  if (!snapshot.exists()) { // Si el documento no existe...
    return null;
  }

  return { // Si existe sacamos todos los datos que necesitamos.
    id: snapshot.id,
    ...snapshot.data(),
  };
};

export const crear_producto = async (data) => {
  const reference = await addDoc(lista_de_productos, data);

  return {
    id: reference.id, // Con la referencia sacamos el ID automático que le puso al documento nuevo la db.
    ...data,
  };
};

export const actualizar_producto = async (id, data) => {
    const reference = doc(db, "productos", id); // Obtenemos la referencia al documento que queremos modificar.

    const snapshot = await getDoc(reference); // Vemos si el documento existe.

    if (!snapshot.exists()) { // Si NO existe devolvemos "nulo".
        return null;
    }

    await updateDoc(reference, data); // Si todo salió bien y encontramos el documento, actualizamos los datos en Firestore.

    return { // Devolvemos el producto actualizado con su ID.
        id: snapshot.id,
        ...data,
    };
};

export const borrar_producto = async (id) => {
  const reference = doc(db, "productos", id); // Traemos la referencia al documento con el ID que nos pasó el usuario

  const snapshot = await getDoc(reference); // Traemos el snapshot (foto) de ese documento

  if (!snapshot.exists()) { // Si no existe el documento, devolvemos null
    return null;
  }

  await deleteDoc(reference); // Si existe el documento, le damos la orden a la db para que lo borre

  return { // Le devolvemos al usuario el ID y los datos del producto borrado
    id: snapshot.id,
    ...snapshot.data(),
  };
};