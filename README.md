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

## CRUD

| CRUD   | Uso Habitual | Método HTTP habitual |
| ------ | ------------ | -------------------- |
| Create | Crear        | POST                 |
| Read   | Leer         | GET                  |
| Update | Actualizar   | PUT                  |
| Delete | Eliminar     | DELETE               |

## Contrato de productos

| Necesidad                                        | Método | Endpoint                         | Respuesta esperada                              | Estado principal esperado | Ejemplo de respuesta |
| ------------------------------------------------ | ------ | -------------------------------- | ----------------------------------------------- | ------------------------- | -------------------- |
| aStatus de la API.                               | GET    | `BASEURL`                        | Objeto en JSON                                  | 200                       | 1                    |
| aListar Productos.                               | GET    | `/api/productos`                 | Array Productos en JSON                         | 200                       | 2                    |
| aObtener un producto.                            | GET    | `/api/productos/:id`             | Objeto Producto en JSON                         | 200                       | 3                    |
| aObtener productos de una categoría.             | GET    | `/api/productos?categoriaId=:id` | Array Productos en JSON                         | 200                       | 4                    |
| aCrear un producto. Requiere autenticación.      | POST   | `/api/productos`                 | Objeto Producto en JSON con ID creado por la DB | 201                       | 5                    |
| aActualizar un producto. Requiere autenticación. | PUT    | `/api/productos/:id`             | Objeto Producto en JSON                         | 200                       | 6                    |
| aEliminar un producto. Requiere autenticación.   | DELETE | `/api/productos/:id`             | Confirmación y datos del producto eliminado     | 200                       | 7                    |
| aListar categorías.                              | GET    | `/api/categorias`                | Array Categorías en JSON                        | 200                       | 8                    |
| aObtener una categoría.                          | GET    | `/api/categorias/:id`            | Objeto Categoría en JSON                        | 200                       | 9                    |
| Crear un usuario.                                | POST   | `/api/auth/registro`             | Objeto Usuario en JSON                          | 201                       | 10                   |
| aAutenticar un usuario. Requiere credenciales.   | POST   | `/api/auth/login`                | Objeto Token en JSON                            | 200                       | 11                   |

## Ejemplos de respuesta

### Ejemplo de respuesta 1

```txt
http://localhost:3000
```

```json
{
    "message": "API funcionando!"
}
```

### Ejemplo de respuesta 2

```txt
http://localhost:3000/api/productos
```

```json
[
    {
        "id": "Egi7SGIx6Z4hBfkyZc5S",
        "nombre": "Termo Lumilagro",
        "precio": 12000,
        "categoriaId": "34i1qXNwm26ndU6YR3Hi",
        "categoria": "Hogar"
    }
]
```

### Ejemplo de respuesta 3

```txt
http://localhost:3000/api/productos/nyO3fQuaBu18rLwFDR91
```

```json
{
    "id": "nyO3fQuaBu18rLwFDR91",
    "nombre": "Guantes de boxeo Premium",
    "precio": 15000,
    "categoriaId": "K7b407RNxqcZyJ9nBGB6",
    "categoria": "Indumentaria"
}
```

### Ejemplo de respuesta 4

```txt
http://localhost:3000/api/productos?categoriaId=34i1qXNwm26ndU6YR3Hi
```

```json
[
    {
        "id": "Egi7SGIx6Z4hBfkyZc5S",
        "categoriaId": "34i1qXNwm26ndU6YR3Hi",
        "nombre": "Termo Lumilagro",
        "precio": 12000,
        "categoria": "Hogar"
    }
]
```

### Ejemplo de respuesta 5

```txt
http://localhost:3000/api/productos
```

```json
// Body -raw
{
    "nombre": "Guantes de boxeo",
    "precio": 75000,
    "categoriaId": "La1OgGb1VWwB1r9vpJGY"
}
```

```json
// Respuesta
{
    "id": "gDcQ8bwa6YISd0BY9Ajp",
    "nombre": "Guantes de boxeo",
    "precio": 75000,
    "categoriaId": "La1OgGb1VWwB1r9vpJGY",
    "categoria": "Deportes"
}
```

### Ejemplo de respuesta 6

```txt
http://localhost:3000/api/productos/nyO3fQuaBu18rLwFDR91
```

```json
// Body -raw
{
    "nombre": "Guantes de boxeo Premium",
    "precio": 80000,
    "categoriaId": "K7b407RNxqcZyJ9nBGB6"
}
```

```json
// Respuesta
{
    "id": "nyO3fQuaBu18rLwFDR91",
    "nombre": "Guantes de boxeo Premium",
    "precio": 80000,
    "categoriaId": "K7b407RNxqcZyJ9nBGB6",
    "categoria": "Indumentaria"
}
```

### Ejemplo de respuesta 7

```txt
http://localhost:3000/api/productos/hHdvXRRTXAVwjJ0nJnOQ
```

```json
{
    "message": "Producto eliminado correctamente",
    "producto": {
        "id": "nyO3fQuaBu18rLwFDR91",
        "nombre": "Guantes de boxeo Premium",
        "precio": 15000,
        "categoriaId": "K7b407RNxqcZyJ9nBGB6",
        "categoria": "Indumentaria"
    }
}
```

### Ejemplo de respuesta 8

```txt
http://localhost:3000/api/categorias
```

```json
[
    {
        "id": "34i1qXNwm26ndU6YR3Hi",
        "nombre": "Hogar"
    }
]
```

### Ejemplo de respuesta 9

```txt
http://localhost:3000/api/categorias/MFcH8UEgByWDPfxR9SUu
```

```json
{
    "id": "MFcH8UEgByWDPfxR9SUu",
    "nombre": "Electrónica"
}
```

### Ejemplo de respuesta 10

```txt
http://localhost:3000/api/auth/registro
```

```json
// Body -raw
{
    "email": "admin2@ejemplo.com",
    "password": "r3FpWiIwy01"
}
```

```json
// Respuesta
{
    "id": "bkj1jhn26ND8gRLKLiXf",
    "email": "admin2@ejemplo.com"
}
```

### Ejemplo de respuesta 11

```txt
http://localhost:3000/api/auth/login
```

```json
// Body -raw
{
    "email": "usuario@ejemplo.com",
    "password": "123456"
}
```

```json
// Respuesta
{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IlpOOW54YTZPUEY1QnhPOVVhNmVPIiwiZW1haWwiOiJ1c3VhcmlvQGVqZW1wbG8uY29tIiwiaWF0IjoxNzk2MjU4NzI3LCJleHAiOjE3OTYyNjIzMjd9.zw9Vxsl6nglh9yy1jQ1QijtIGiEXON1bDyHnpwgwfLQ"
}
```
