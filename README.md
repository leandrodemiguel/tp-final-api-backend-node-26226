# TP final curso Backend con Node.

# Descripción

Esta es una API simple para gestionar productos. Permite leer, crear, actualizar y eliminar productos. También tiene incorporada seguridad para que una persona no autenticada no pueda crear, actualizar ni eliminar productos. Las operaciones de lectura soin públicas. Por último, la API permite filtrar por ID de producto y por categoría.

## Paquetes

Se utilizan los siguientes paquetes:

- express
- cors
- dotenv
- firebase
- jsonwebtoken
- bcryptjs

Pueden instalarse con el siguiente comando:

```bash
npm i express cors dotenv firebase jsonwebtoken bcryptjs
```

## Endpoints

- `GET BASEURL`: Status de la API
- `GET /api/productos`: Obtiene la lista de todos los productos cargados en la DB.
- `GET /api/productos/:id`: Obtiene los detalles de un producto específico por su ID.
- `GET /api/categorias`: Obtiene la lista de todas las categorías cargadas en la DB.
- `GET /api/categorias/:id`: Obtiene los detalles de una categoría específica por su ID.
- `GET /api/productos?categoriaId=:id`: Obtiene la lista de todos los productos de una categoría.
- `POST /api/auth/registro`: Crea un nuevo usuario.
- `POST /api/auth/login`: Pasa a la API los datos del email y contraseña para autenticar a un usuario existente.
- `POST /api/productos`: Crea un nuevo producto. Requiere autenticación previa.
- `PUT /api/productos/:id`: Actualiza un producto existente por su ID. Requiere autenticación previa.
- `DELETE /api/productos/:id`: Elimina un producto existente por su ID. Requiere autenticación previa.

## Ejemplo de respuesta

```json
[
    { "id": 1, "nombre": "Producto 1", "precio": 100 },
    { "id": 2, "nombre": "Producto 2", "precio": 200 }
]
```

## CRUD

| CRUD   | Uso Habitual | Método HTTP habitual |
| ------ | ------------ | -------------------- |
| Create | Crear        | POST                 |
| Read   | Leer         | GET                  |
| Update | Actualizar   | PUT                  |
| Delete | Eliminar     | DELETE               |

## Contrato de productos

| Necesidad              | Método | Endpoint         | Respuesta esperada                | Estado principal esperado |
| ---------------------- | ------ | ---------------- | --------------------------------- | ------------------------- |
| Listar Productos       | GET    | /api/productos   | Array Productos en JSON           | 200                       |
| Obtener un producto    | GET    | /api/productos/1 | Objeto Producto en JSON           | 200                       |
| Crear un producto      | POST   | /api/productos   | Un objeto Producto en JSON con ID | 201                       |
| Actualizar un producto | PUT    | /api/productos/1 | Un objeto Producto en JSON        | 200                       |
| Eliminar un producto   | DELETE | /api/productos/1 | Confirmación o sin contenido      | 200 o 204                 |

/api/productos/{id}
