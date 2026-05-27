# Sistema de Gestión ERP - DNA Music

ERP interno diseñado para la gestión de estudiantes, sedes y usuarios.

## Instalación
1. Clonar el repositorio: `git clone <url>`
2. **Backend:** Entrar a `/api`, ejecutar `npm install` y configurar variables de entorno (DB_URL, JWT_SECRET).
3. **Frontend:** Entrar a `/web`, ejecutar `npm install` y luego `npm run dev`.

## Estructura
- `/api`: Backend en Node.js + TypeScript + Prisma.
- `/web`: Frontend en React.
- `/prisma`: Esquema de base de datos.

## Consideraciones
- El sistema utiliza autenticación basada en tokens JWT.
- Se ha priorizado la protección de rutas tanto en frontend como en backend.