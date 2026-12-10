# 📋 Test Plan — Restaurant Order Queue

## 1. Objetivo y Alcance (Scope)
Verificar que el flujo completo de creación, encolado y actualización de estados de pedidos funcione según las reglas de negocio, garantizando la integridad de los datos entre **TheMealDB API**, el **Frontend**, el **Backend** y la base de datos **SQLite**.

### Funcionalidades dentro del alcance (In-Scope)
* Consulta y filtrado de platos desde TheMealDB API.
* Creación de pedidos con uno o varios platos y notas adicionales.
* Encolado cronológico de pedidos (FIFO: *First-In, First-Out*).
* Transición válida de estados del pedido (`PENDING` → `PREPARING` → `READY` → `DELIVERED`).
* Persistencia y consistencia relacional en las tablas `orders` y `order_items`.

### Fuera del alcance (Out-of-Scope)
* Pasarela de pagos reales o facturación electrónica.
* Gestión de inventario de ingredientes en tiempo real.

---

## 2. Estrategia y Niveles de Prueba
1. **Pruebas Funcionales (Caja Negra):**
   * Aplicación de *Equivalence Partitioning* y *Boundary Value Analysis* en cantidades de platos (`0`, `1`, `2`, valores negativos) y longitud de notas/identificador de mesa.
2. **Pruebas de Integración y API:**
   * Validación de respuestas de TheMealDB (categorías, búsqueda por plato, manejo de respuestas vacías o errores de red).
   * Validación de endpoints propios (`POST /orders`, `GET /orders`, `PATCH /orders/:id/status`).
3. **Validación de Base de Datos (SQL):**
   * Comprobación de integridad referencial (`FOREIGN KEY`), restricciones (`NOT NULL`, `CHECK`) y ordenamiento FIFO (`ORDER BY created_at ASC`).
4. **Automatización E2E (Cypress):**
   * Automatización del flujo crítico de pedido y simulación de respuestas API mediante `cy.intercept()`.

---

## 3. Criterios de Entrada y Salida
* **Criterio de Entrada:** Esquema SQLite creado, API conectada y entorno local operativo.
* **Criterio de Salida:** 100% de los casos de prueba críticos (flujo de pedido y cola FIFO) aprobados y sin defectos bloqueantes abiertos.