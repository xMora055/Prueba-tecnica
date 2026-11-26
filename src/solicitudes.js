const TIPOS_VALIDOS = ['Diferencia de inventario', 'Producto dañado'];
const PRIORIDADES_VALIDAS = ['Alta', 'Media', 'Baja'];
const ESTADOS_VALIDOS = ['Pendiente', 'En proceso', 'Resuelta'];

const solicitudes = [];


function crearSolicitud(datos) {
  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) {
    return { ok: false, status: 400, error: 'Envía un objeto JSON válido.' };
  }

  const { id, tienda, tipo, descripcion, prioridad, estado = 'Pendiente' } = datos;

  if (!Number.isInteger(id) || id <= 0) {
    return { ok: false, status: 400, error: 'El id debe ser un número entero positivo.' };
  }
  if (typeof tienda !== 'string' || !tienda.trim()) {
    return { ok: false, status: 400, error: 'El campo tienda es obligatorio.' };
  }
  if (typeof descripcion !== 'string' || !descripcion.trim()) {
    return { ok: false, status: 400, error: 'El campo descripcion es obligatorio.' };
  }

  if (!TIPOS_VALIDOS.includes(tipo)) {
    return { ok: false, status: 400, error: `Tipo inválido. Use: ${TIPOS_VALIDOS.join(', ')}` };
  }
  if (!PRIORIDADES_VALIDAS.includes(prioridad)) {
    return { ok: false, status: 400, error: `Prioridad inválida. Use: ${PRIORIDADES_VALIDAS.join(', ')}` };
  }
  if (!ESTADOS_VALIDOS.includes(estado)) {
    return { ok: false, status: 400, error: `Estado inválido. Use: ${ESTADOS_VALIDOS.join(', ')}` };
  }

  //revisa si ya existe al menos una solicitud con ese mismo id 
  if (solicitudes.some((item) => item.id === id)) {
    return { ok: false, status: 409, error: `Ya existe una solicitud con el id ${id}.` };
  }

  // Construye el objeto
  const nueva = {
    id,
    tienda: tienda.trim(),
    tipo,
    descripcion: descripcion.trim(),
    prioridad,
    estado,
    fecha_creacion: new Date().toISOString(),
  };

  solicitudes.push(nueva);
  return { ok: true, solicitud: nueva };
}

// Devuelve todas las solicitudes
function listarSolicitudes({ estado, prioridad } = {}) {
  if (estado !== undefined && !ESTADOS_VALIDOS.includes(estado)) {
    return { ok: false, status: 400, error: `Estado inválido. Use: ${ESTADOS_VALIDOS.join(', ')}` };
  }
  if (prioridad !== undefined && !PRIORIDADES_VALIDAS.includes(prioridad)) {
    return { ok: false, status: 400, error: `Prioridad inválida. Use: ${PRIORIDADES_VALIDAS.join(', ')}` };
  }

  const filtradas = solicitudes.filter(
    (s) => (!estado || s.estado === estado) && (!prioridad || s.prioridad === prioridad)
  );
  return { ok: true, solicitudes: filtradas };
}

// Vacía el arreglo en memoria
function limpiarSolicitudes() {
  solicitudes.length = 0;
}

module.exports = { crearSolicitud, listarSolicitudes, limpiarSolicitudes };
