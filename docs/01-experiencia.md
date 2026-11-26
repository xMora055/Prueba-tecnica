# 01 / Tu experiencia, sin adornos

## 1. Sistema CRM de gestión de órdenes – ESIE Eleinco SAS
- **Problema y contexto de negocio:** Actualizar un CRM antiguo que presentaba demoras operativas, redundancia y duplicidad de datos, además de órdenes inconclusas en el seguimiento de radios de telecomunicaciones (desde recepción hasta reparación, envío o baja).
- **Tecnologías y por qué fueron adecuadas:** Node.js, JavaScript, CSS, SQLServer y Bootstrap. Eran el estándar del equipo de desarrollo de la empresa, lo que facilitó construir la solución de punta a punta con un mismo lenguaje y mantener compatibilidad con el entorno existente.
- **Contribución concreta:** Desarrollo completo desde cero respetando el flujo operativo real del negocio: ingreso de radios en recepción, registro de información, paso a laboratorio técnico y gestión de decisiones finales (reparación, envío a empresa o baja).
- **Decisión difícil / limitación y cómo se abordó:** Iniciar la migración de los usuarios desde el sistema anterior, ya que estaban muy acostumbrados a la herramienta previa. Se abordó brindando acompañamiento y soporte directo durante la transición para asegurar la adopción de la nueva plataforma.
- **Qué cambiaría hoy:** Estructuraría mejor la lógica del código desde el inicio, reforzaría las medidas de seguridad y diseñaría interfaces más modernas.

---

## 2. Sistema de control de acceso – SecurityTools
- **Problema y contexto de negocio:** Modernizar un sistema basado en tecnologías antiguas con interfaces poco amigables, orientado al registro de visitantes, control de destino (apartamento/unidad) y almacenamiento seguro de ingresos.
- **Tecnologías y por qué fueron adecuadas:** Node.js, JavaScript, CSS, SQLServer y Bootstrap. Permitieron renovar la experiencia visual en web y gestionar de forma estructurada y relacional los registros de accesos y usuarios.
- **Contribución concreta:** Desarrollo del frontend para el registro de personas, captura de información personal, asignación del apartamento de destino, confirmación del acceso y persistencia en base de datos.
- **Decisión difícil / limitación y cómo se abordó:** Manejar un entorno multiempresa donde cada organización tenía sus propios usuarios, guardas y apartamentos. Se abordó diseñando un desglose completo de permisos para aislar los datos y garantizar que cada usuario visualizara únicamente la información de su empresa.
- **Qué cambiaría hoy:** Mejoraría el esquema de permisos y aislamiento de datos, ya que en su momento el filtrado dependía únicamente de consultar por el ID del guarda o usuario registrado en la base de datos.

---

## 3. Verificación de radios en tiempo real – AVPL
- **Problema y contexto de negocio:** Dar continuidad a una plataforma GPS existente para visualizar en tiempo real el recorrido y la ubicación actualizada de personas portadoras de radios de telecomunicaciones con fines de monitoreo y vigilancia.
- **Tecnologías y por qué fueron adecuadas:** Node.js, JavaScript, CSS, SQLServer y Bootstrap. Permitieron construir una interfaz ágil y adaptable para consultar rutas activas sobre los datos almacenados en la base relacional.
- **Contribución concreta:** Desarrollo de una interfaz web moderna con JavaScript y Bootstrap que permitía seleccionar uno o varios radios simultáneamente, visualizar su trazado en tiempo real y realizar seguimiento continuo.
- **Decisión difícil / limitación y cómo se abordó:** Captar y reflejar de forma estable las actualizaciones periódicas de ubicación cada 15 a 30 segundos. Se abordó ajustando el flujo de actualización para refrescar la posición en la aplicación web de forma fluida sin sobrecargar la vista.
- **Qué cambiaría hoy:** El desarrollo cumplió con el objetivo esperado en precisión de localización, optimización de datos e interfaz visual, por lo que mantendría la solución tal como se implementó.
