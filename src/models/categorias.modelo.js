import { collection, getDocs, doc, getDoc } from "firebase/firestore";

import { db } from "../config/firebase.js";

const lista_de_categorias = collection(db, "categorias");

export const todas_las_categorias = async () => {
    const snapshot = await getDocs(lista_de_categorias);

    return snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
    }));
};

export const categoria_por_id = async (id) => {
    const reference = doc(db, "categorias", id);
    const snapshot = await getDoc(reference);

    if (!snapshot.exists()) {
        return null;
    }

    return {
        id: snapshot.id,
        ...snapshot.data(),
    };
};
