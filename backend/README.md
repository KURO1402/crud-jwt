# Backend – CRUD JWT

## Requisitos
- Node.js 18+
- MySQL corriendo con la base de datos `crud_jwt`

## Instalación
```bash
npm install
```

## Configurar .env
Edita el archivo `.env` con tus credenciales MySQL:
```
DB_USER=root
DB_PASSWORD=tu_password
```

## Ejecutar
```bash
# Desarrollo (con nodemon)
npm run dev

# Producción
npm start
```

## Endpoints

### AUTH (público)
| Método | Ruta         | Body                          |
|--------|--------------|-------------------------------|
| POST   | /auth/login  | `{ "usuario":"admin", "clave":"123456" }` |

### CATEGORÍAS (requiere Bearer Token)
| Método | Ruta              |
|--------|-------------------|
| GET    | /categorias       |
| GET    | /categorias/:id   |
| POST   | /categorias       |
| PUT    | /categorias/:id   |
| DELETE | /categorias/:id   |

### PRODUCTOS (requiere Bearer Token)
| Método | Ruta             |
|--------|------------------|
| GET    | /productos       |
| GET    | /productos/:id   |
| POST   | /productos       |
| PUT    | /productos/:id   |
| DELETE | /productos/:id   |

### ERRORES (requiere Bearer Token)
| Método | Ruta            | Descripción                  |
|--------|-----------------|------------------------------|
| GET    | /errors         | Lista todos los errores      |
| GET    | /errors/force   | Fuerza un error de prueba    |
