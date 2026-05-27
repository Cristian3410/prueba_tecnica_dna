# Análisis Técnico

## Arquitectura del Proyecto
El sistema se construyó bajo una arquitectura cliente-servidor:
- [cite_start]**Backend:** Desarrollado en Node.js, utilizando Prisma como ORM para la interacción con PostgreSQL.
- **Frontend:** Single Page Application (SPA) con React, utilizando `react-router-dom` para el control de navegación y rutas protegidas.

## Decisiones de Seguridad
- [cite_start]**Protección de Rutas:** Se implementaron componentes `ProtectedRoute` y `PublicRoute` para validar el estado de autenticación (JWT) antes de renderizar componentes, evitando que usuarios no autorizados o ya autenticados (en el caso de login/registro) accedan a rutas incorrectas.
- **Gestión de Estado:** El uso de `replace: true` en la navegación tras acciones críticas (como el registro) previene el comportamiento no deseado del botón "atrás" del navegador, mejorando la seguridad y la experiencia del usuario.

## Retos enfrentados
- **Sincronización de estado:** El mayor desafío fue asegurar que el estado de autenticación estuviera disponible antes de renderizar la aplicación. Se resolvió mediante el uso de `useEffect` en las rutas protegidas, gestionando un estado de `loading` inicial.