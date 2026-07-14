# HOSPITALIA

Plataforma de gestión hospitalaria — Proyecto académico, materia **Desarrollo Web Integral**, UTP.

## Equipo

| Integrante | Rol | GitHub |
|---|---|---|
| Marcos Cárcamo Arroyo | Backend | [@mscarcamo-440](https://github.com/mscarcamo-440) |
| Jesús Antonio Sosa Corona | Frontend | [@JesusCorona010](https://github.com/JesusCorona010) |
| Carlos Fernando Martínez Hernández | Base de datos | [@zerot-atomic](https://github.com/zerot-atomic) |

## Stack tecnológico

- **Frontend (evidencia de este módulo):** HTML + CSS + JavaScript
- **Backend:** Node.js + Express.js
- **Base de datos:** PostgreSQL
- **Arquitectura:** Monolito modular
- **Metodología:** Scrum

## Estructura del proyecto

```
hospitalia/
├── backend/
│   └── src/
│       ├── index.js
│       ├── routes/citas.js
│       ├── repositories/citaRepository.js
│       └── models/
├── frontend/
│   └── public/
│       ├── citas.html
│       ├── css/citas.css
│       └── js/citas.js
├── database/
│   └── schema.sql
└── README.md
```

## Flujo de trabajo (Git)

Este proyecto sigue un flujo de ramas simplificado tipo Gitflow:

```
main        → versión estable
 └── develop → integración de cambios
      ├── feature/backend    (Marcos)
      ├── feature/frontend   (Jesús)
      └── feature/database   (Carlos)
```

Cada integrante trabaja en su rama `feature/*`, y los cambios se integran a `develop`
mediante Pull Requests. Ver el documento **Producto 2** para el detalle de comandos
utilizados y evidencia del flujo de trabajo.

## Módulo documentado en Producto 2

Módulo de **Citas** (registro y consulta de citas médicas), incluyendo:
- Patrón Repository en la capa de acceso a datos (backend)
- Página de listado de citas en HTML/CSS/JS que consume la API del backend (frontend)
- Esquema relacional en PostgreSQL (base de datos)
