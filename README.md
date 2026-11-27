# Proyecto Final Backend Node.js

API REST desarrollada con Express, Firebase Firestore y autenticación JWT.

## Tecnologías

- Node.js
- Express
- Firebase Firestore
- JSON Web Tokens (JWT)
- dotenv
- CORS

## Requisitos

- Node.js
- Proyecto de Firebase con Firestore habilitado
- npm

## Instalación y ejecución

1. Instalar dependencias:

```bash
npm install
```

2. Crear un archivo `.env` a partir de `.env.example` y completar las variables:

```env
API_KEY=
AUTH_DOMAIN=
PROJECT_ID=
STORAGE_BUCKET=
MESSAGING_SENDER_ID=
APP_ID=
PORT=3000

JWT_SECRET=una_clave_larga_y_aleatoria
DEMO_EMAIL=admin@ejemplo.com
DEMO_PASSWORD=clave123
```

3. Iniciar el servidor:

```bash
npm start
```

Modo desarrollo con recarga automática:

```bash
npm run dev
```

Por defecto, la API estará disponible en `http://localhost:3000`.

## Credenciales de prueba

| Campo | Valor |
| --- | --- |
| Email | `admin@ejemplo.com` |
| Contraseña | `clave123` |

## Base URL

```text
http://localhost:3000
```

## Formato general

- Los cuerpos se envían como JSON.
- La cabecera para JSON es `Content-Type: application/json`.
- Los endpoints protegidos requieren un JWT:

```text
Authorization: Bearer TU_TOKEN
```

El token obtenido al iniciar sesión vence después de una hora.

## Endpoints

### Estado de la API

#### `GET /`

Comprueba que el servidor está funcionando.

**Autenticación:** No requerida.

**Respuesta exitosa: `200 OK`**

```json
{
  "message": "API funcionando"
}
```

### Autenticación

#### `POST /api/auth/login`

Valida las credenciales demo y devuelve un token JWT.

**Autenticación:** No requerida.

**Body:**

| Campo | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- |
| `email` | string | Sí | Email definido en `DEMO_EMAIL`. |
| `password` | string | Sí | Contraseña definida en `DEMO_PASSWORD`. |

**Ejemplo:**

```json
{
  "email": "admin@ejemplo.com",
  "password": "clave123"
}
```

**Respuesta exitosa: `200 OK`**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Errores:**

- `422 Unprocessable Entity`: falta `email` o `password`.

```json
{
  "error": "Email y contraseña son obligatorios"
}
```

- `401 Unauthorized`: las credenciales no coinciden con las configuradas.

```json
{
  "error": "Credenciales incorrectas"
}
```

### Productos

Los datos pueden incluir `id`, `nombre`, `precio`, `descripcion` y `categoria`. El `id` es generado por Firestore.

#### `GET /api/products`

Obtiene todos los productos.

**Autenticación:** No requerida.

**Parámetros:** Ninguno.

**Respuesta exitosa: `200 OK`**

```json
[
  {
    "id": "abc123",
    "nombre": "Notebook",
    "precio": 1500,
    "descripcion": "Notebook de 16 pulgadas",
    "categoria": "Computación"
  }
]
```

**Error:**

- `500 Internal Server Error`: no fue posible consultar Firestore.

```json
{
  "error": "Error al obtener productos"
}
```

#### `GET /api/products/:id`

Obtiene un producto por su identificador de Firestore.

**Autenticación:** No requerida.

**Parámetros de ruta:**

| Parámetro | Tipo | Descripción |
| --- | --- | --- |
| `id` | string | ID del producto. |

**Ejemplo:**

```text
GET /api/products/abc123
```

**Respuesta exitosa: `200 OK`**

```json
{
  "id": "abc123",
  "nombre": "Notebook",
  "precio": 1500,
  "descripcion": "Notebook de 16 pulgadas",
  "categoria": "Computación"
}
```

**Errores:**

- `404 Not Found`: no existe un producto con ese ID.

```json
{
  "error": "No se encontró el producto"
}
```

- `500 Internal Server Error`: ocurrió un error al consultar Firestore.

```json
{
  "error": "Error al obtener productos"
}
```

#### `POST /api/products`

Crea un producto nuevo en Firestore.

**Autenticación:** Requerida. Enviar el token obtenido en login mediante `Authorization: Bearer TU_TOKEN`.

**Body:**

| Campo | Tipo | Obligatorio | Descripción |
| --- | --- | --- | --- |
| `nombre` | string | Sí | Nombre no vacío. |
| `precio` | number | Sí | Precio mayor que cero. |
| `descripcion` | string | No | Descripción opcional. |
| `categoria` | string | No | Categoría opcional. |

**Ejemplo:**

```json
{
  "nombre": "Notebook",
  "precio": 1500,
  "descripcion": "Notebook de 16 pulgadas",
  "categoria": "Computación"
}
```

**Respuesta exitosa: `201 Created`**

```json
{
  "message": "Producto creado correctamente",
  "product": {
    "id": "abc123",
    "nombre": "Notebook",
    "precio": 1500,
    "descripcion": "Notebook de 16 pulgadas",
    "categoria": "Computación"
  }
}
```

**Errores:**

- `400 Bad Request`: el body no cumple las validaciones.

```json
{
  "error": "Nombre y precio válidos son obligatorios. Descripcion y categoria deben texto si se envian"
}
```

- `401 Unauthorized`: falta el encabezado `Authorization` o no tiene el formato `Bearer <token>`.

```json
{
  "error": "Token requerido"
}
```

- `403 Forbidden`: el token es inválido o venció.

```json
{
  "error": "Token inválido o vencido"
}
```

- `500 Internal Server Error`: no fue posible crear el producto.

```json
{
  "error": "Error al crear producto"
}
```

#### `DELETE /api/products/:id`

Elimina un producto por su identificador de Firestore.

**Autenticación:** Requerida. Enviar el token obtenido en login mediante `Authorization: Bearer TU_TOKEN`.

**Parámetros de ruta:**

| Parámetro | Tipo | Descripción |
| --- | --- | --- |
| `id` | string | ID del producto que se desea eliminar. |

**Ejemplo:**

```text
DELETE /api/products/abc123
```

**Respuesta exitosa: `200 OK`**

```json
{
  "message": "Producto eliminado",
  "product": {
    "id": "abc123",
    "nombre": "Notebook",
    "precio": 1500,
    "descripcion": "Notebook de 16 pulgadas",
    "categoria": "Computación"
  }
}
```

**Errores:**

- `404 Not Found`: no existe un producto con ese ID.

```json
{
  "error": "Producto no encontrado"
}
```

- `401 Unauthorized`: falta el token o no tiene el formato Bearer.

```json
{
  "error": "Token requerido"
}
```

- `403 Forbidden`: el token es inválido o venció.

```json
{
  "error": "Token inválido o vencido"
}
```

- `500 Internal Server Error`: no fue posible eliminar el producto.

```json
{
  "error": "Error al eliminar producto"
}
```

## Ejemplo de uso con curl

### Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@ejemplo.com","password":"clave123"}'
```

### Crear producto

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TU_TOKEN" \
  -d '{"nombre":"Notebook","precio":1500,"descripcion":"Notebook de 16 pulgadas","categoria":"Computación"}'
```

### Obtener productos

```bash
curl http://localhost:3000/api/products
```

### Eliminar producto

```bash
curl -X DELETE http://localhost:3000/api/products/abc123 \
  -H "Authorization: Bearer TU_TOKEN"
```