# Novedades de Inventario — Prototipo API REST

Prototipo funcional en **Node.js + Express** para centralizar reportes de novedades de inventario enviados por tiendas, validar reglas básicas de negocio, evitar duplicados y consultar solicitudes filtradas por estado y prioridad. Incluye una interfaz web sencilla en la raíz (`/`) para probar el flujo visualmente.

---

## Estructura del proyecto

```text
├── docs/                  # Entregables escritos (01 experiencia, 03 diseño, 04 bitácora IA)
├── src/
│   ├── solicitudes.js     # Almacenamiento en memoria, validaciones y filtros
│   ├── app.js             # Configuración de Express, rutas y manejo de errores HTTP
│   ├── server.js          # Arranque del servidor HTTP (puerto 3000)
│   └── index.html         # Interfaz web sencilla para registrar y filtrar solicitudes
├── tests/
│   └── solicitudes.test.js # Pruebas automatizadas con node:test
├── package.json
└── README.md
```

---

## Cómo ejecutar

### Requisitos
- **Node.js** v20+ (probado en `v24.12.0`).

### Instalación y arranque
```powershell
npm install
npm start
```
El servidor queda escuchando en `http://localhost:3000`.

- Al abrir `http://localhost:3000/` en el navegador se carga la interfaz web para registrar y consultar novedades.
- Para desarrollo con recarga automática:
  ```powershell
  npm run dev
  ```

---

## Endpoints disponibles

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| `GET` | `/` | Sirve la interfaz web sencilla (`src/index.html`) |
| `POST` | `/solicitudes` | Registra una nueva novedad de inventario |
| `GET` | `/solicitudes` | Lista todas las solicitudes o filtra por `estado` y `prioridad` |

### Ejemplo de registro (`POST /solicitudes`)
```json
{
  "id": 101,
  "tienda": "Santafé",
  "tipo": "Diferencia de inventario",
  "descripcion": "Faltan 5 unidades",
  "prioridad": "Alta",
  "estado": "Pendiente"
}
```
## Cómo probar y casos de prueba

Las pruebas automatizadas usan el módulo nativo `node:test` (sin dependencias adicionales):

```powershell
npm test
```

### Resultados esperados vs. observados

Ejecución verificada con `npm test` (`5` pruebas ejecutadas, `5` aprobadas, `0` fallidas):

| Caso | Escenario | Resultado esperado | Resultado observado |
| :--- | :--- | :--- | :--- |
| **Caso 1** | Registro válido (`id: 101`, sin enviar `estado`) | Retorna `ok: true`, asigna `estado: "Pendiente"` y genera `fecha_creacion` ISO | **Pasó** (`1.87 ms`) — se creó el registro con fecha automática y estado `"Pendiente"` |
| **Caso 2** | Consulta filtrada (`estado=Pendiente`, `prioridad=Alta`) | Retorna `ok: true` devolviendo únicamente las coincidencias (`id: 101`) | **Pasó** (`0.18 ms`) — filtró correctamente entre dos solicitudes registradas |
| **Caso 3 (Error)** | Registro con `tipo` fuera de catálogo (`"Otro tipo"`) | Retorna `ok: false`, código `400` y mensaje indicando los tipos permitidos | **Pasó** (`0.25 ms`) — rechazó con `400` y mensaje `"Tipo inválido..."` |
| **Caso 4 (Error)** | Registro duplicado (`id: 101` repetido) | Retorna `ok: false`, código `409` y mensaje de conflicto de identificador | **Pasó** (`1.13 ms`) — rechazó con `409` (`"Ya existe una solicitud con el id 101."`) |
| **Caso 5 (Error)** | Consulta con filtro inválido (`prioridad=Urgente`) | Retorna `ok: false`, código `400` y mensaje indicando prioridades válidas | **Pasó** (`0.13 ms`) — rechazó con `400` (`"Prioridad inválida..."`) |

---

## Supuestos adoptados

1. **`id`**: obligatorio, número entero positivo único por solicitud.
2. **`tienda` y `descripcion`**: obligatorios, cadenas de texto no vacías (se aplica `.trim()`).
3. **`tipo`**: obligatorio, restringido a dos categorías iniciales: `"Diferencia de inventario"` y `"Producto dañado"`.
4. **`prioridad`**: obligatoria, valores admitidos: `"Alta"`, `"Media"`, `"Baja"`.
5. **`estado`**: opcional al crear (toma `"Pendiente"` por defecto); valores admitidos: `"Pendiente"`, `"En proceso"`, `"Resuelta"`.
6. **`fecha_creacion`**: asignada siempre por el servidor (`new Date().toISOString()`) al momento de registrar.

---

## Decisiones técnicas y limitaciones

- **Persistencia elegida (en memoria):** se optó por un arreglo en memoria dentro de [src/solicitudes.js](src/solicitudes.js) para mantener el prototipo simple, sin configuración externa ni archivos de base de datos, priorizando reglas claras de validación y facilidad de prueba. Toda la lógica de almacenamiento está aislada en ese archivo.
- **Decisión técnica descartada:** se descartó integrar **SQLite con ORM** o **TypeScript** en esta iteración porque agregaba configuración de esquemas, compilación y dependencias adicionales innecesarias para el alcance de un prototipo de 150 minutos.
- **Limitación para una siguiente versión:** al vivir en memoria, los datos se pierden cuando se reinicia el servidor. Para una v2 sería necesario agregar persistencia en base de datos (SQLite/PostgreSQL), endpoint de actualización de estado (`PATCH /solicitudes/:id`), paginación en `GET /solicitudes` y autenticación.

---

## Documentación adicional y registro de trabajo

- Documentos del reto en `docs/` *(sección 01 experiencia, sección 03 diseño de evolución y sección 04 bitácora de IA)*.
- Historial cronológico detallado disponible mediante `git log --oneline`.
- **Tiempo real invertido:** `[Completar al finalizar, ej. XX minutos]`.
