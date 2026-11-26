# 03 / Diseñar también es decidir: Evolución del prototipo

## Selección de herramientas (Enfoque híbrido)
Para evolucionar el prototipo hacia un entorno productivo se propone una arquitectura **híbrida**:

1. **Código en Node.js (API) para validar tiendas contra la API de catálogo:**
   La validación debe ocurrir antes de guardar la solicitud (`POST /solicitudes`), en milisegundos y con control directo de códigos HTTP.
2. **Power Automate (disparado por Webhook) para notificar por Teams o correo:**
   En entornos corporativos con Microsoft 365, Power Automate resuelve de forma nativa la conexión con Teams y Outlook sin programar ni mantener servidores SMTP ni tokens de correo dentro de la API.

---

## Diagrama de arquitectura propuesta

```mermaid
flowchart TD
    A["1. Tienda envia POST /solicitudes"] --> B["2. API Node.js valida tienda"]
    B --> CAT["API Externa de Catalogo o Cache"]
    CAT --> C{"Tienda valida?"}
    C -->|No| D["Responde error 400"]
    C -->|Si| E["3. Guarda en BD y responde 201"]
    E --> F{"Prioridad Alta y sin notificar?"}
    F -->|No| G["Fin"]
    F -->|Si| H["4. Avisa a Power Automate"]
    H --> I["5. Envia Teams o Correo y marca notificada"]
```

---

## Decisiones clave del diseño

### 1. Notificaciones de prioridad alta sin duplicados
- **Disparo único al crear:** El aviso solo se genera cuando la solicitud pasa todas las validaciones y se crea por primera vez (`201`). Si el cliente reintenta con el mismo `id`, la API responde `409` y **no** vuelve a disparar la notificación.
- **Idempotencia:** Cada solicitud incluye un campo `notificada` (inicia en `false`) y un identificador de evento (`id_evento: "alta-<id>"`). Antes de enviar el mensaje, el flujo verifica que no haya sido procesado; al confirmarse el envío en Teams/correo se actualiza `notificada = true`.

### 2. Manejo de credenciales
- **Cero secretos en el código o en Git:** La API Key del catálogo externo y la URL/token del Webhook de Power Automate se cargan mediante **variables de entorno** en desarrollo.
- **Mínimo privilegio:** La conexión de Power Automate a Teams/correo usa una cuenta de servicio dedicada con permisos restringidos únicamente al canal o buzón de novedades de inventario.

### 3. Indisponibilidad de la API, reintentos y fallos
- **Validación de tienda (API de catálogo caída o lenta):**
  - Se define un **timeout corto** (ej. 3 segundos) y hasta **2 reintentos** con espera corta solo ante fallos de red.
  - **Caché de respaldo (TTL):** La API mantiene en memoria/caché el catálogo de tiendas válidas actualizado periódicamente (ej. cada 15 min). Si la API externa falla, valida temporalmente contra la caché para no detener la operación de las tiendas.
- **Envío de notificaciones (Teams / correo caído):**
  - **Proceso asíncrono desacoplado:** Si el servicio de notificación falla, **no se rechaza ni se pierde el registro de la novedad**; la solicitud queda guardada y el usuario recibe `201`.
  - **Reintentos y manejo de fallos:** Tanto el llamado al Webhook como los conectores de Power Automate aplican **reintentos con backoff exponencial** (ej. 10 s, 1 min, 5 min). Si tras agotar reintentos el envío sigue fallando, el evento se registra en una **tabla/cola de fallos (Dead-Letter)** y genera un registro de alerta técnica para reintento manual sin duplicar avisos previos.
