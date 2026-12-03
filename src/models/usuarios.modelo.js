import { collection, addDoc, getDocs, query, where } from "firebase/firestore";
import { db } from "../config/firebase.js";

const lista_de_usuarios = collection(db, "usuarios");

export const usuarios_por_email = async (email) => {
  const querySnapshot = await getDocs(
    query(lista_de_usuarios, where("email", "==", email)),
  );
  if (querySnapshot.empty) return null;

  const userDoc = querySnapshot.docs[0];

  return { id: userDoc.id, ...userDoc.data() };
};

export const crear_usuario = async ({ email, password }) => {
  const userRef = await addDoc(lista_de_usuarios, { email, password });

  return { id: userRef.id, email, password };
};
