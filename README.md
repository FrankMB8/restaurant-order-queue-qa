# 🍽️ Restaurant Order Queue — Full-Stack & QA Portfolio Project

Aplicación web de gestión de pedidos para restaurantes con cola de cocina en tiempo real (**FIFO**), integración con la API externa **TheMealDB** y persistencia en base de datos relacional (**SQLite**), acompañada de una estrategia integral de pruebas manuales, validación de datos SQL y automatización E2E (**Cypress**).

## 🎯 Objetivo del Proyecto
Simular un flujo operativo real donde los clientes realizan pedidos desde el catálogo del restaurante, el sistema los encola por orden estricto de llegada (`PENDING` → `PREPARING` → `READY` → `DELIVERED`) y se asegura la calidad del software en cada capa: interfaz de usuario, integración con API y persistencia en base de datos.

## 🏗️ Arquitectura y Estructura del Repositorio
```text
restaurant-order-queue-qa/
├── frontend/       # Interfaz de cliente (menú + carrito) y monitor de cocina
├── backend/        # API REST en Node.js + conexión con SQLite
├── database/       # Esquema relacional (schema.sql) y datos iniciales (seed.sql)
├── docs/           # Documentación QA (Test Plan, Test Cases, Arquitectura)
├── cypress/        # Suite de pruebas automatizadas E2E & API Interception
├── .gitignore
└── README.md