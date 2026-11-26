const { describe, it, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const {crearSolicitud,listarSolicitudes,limpiarSolicitudes,} = require('../src/solicitudes');

describe('Novedades de inventario - solicitudes', () => {
  //limpiar el estado de memoria
  beforeEach(() => {
    limpiarSolicitudes();
  });

  it('Caso 1: registra una solicitud válida y asigna fecha_creacion y estado por defecto', () => {
    const resultado = crearSolicitud({
      id: 101,
      tienda: 'Santafé',
      tipo: 'Diferencia de inventario',
      descripcion: 'Faltan 5 unidades',
      prioridad: 'Alta',
    });

    assert.equal(resultado.ok, true);
    assert.equal(resultado.solicitud.id, 101);
    assert.equal(resultado.solicitud.estado, 'Pendiente');
    assert.ok(resultado.solicitud.fecha_creacion);
  });

  it('Caso 2: filtra solicitudes por estado y prioridad', () => {
    crearSolicitud({
      id: 101,
      tienda: 'Santafé',
      tipo: 'Diferencia de inventario',
      descripcion: 'Faltan 5 unidades',
      prioridad: 'Alta',
      estado: 'Pendiente',
    });
    crearSolicitud({
      id: 102,
      tienda: 'Andino',
      tipo: 'Producto dañado',
      descripcion: 'Empaque roto',
      prioridad: 'Media',
      estado: 'Pendiente',
    });

    const consulta = listarSolicitudes({ estado: 'Pendiente', prioridad: 'Alta' });

    assert.equal(consulta.ok, true);
    assert.equal(consulta.solicitudes.length, 1);
    assert.equal(consulta.solicitudes[0].id, 101);
  });

  it('Caso 3 (error): devuelve 400 cuando faltan campos o el tipo no es válido', () => {
    const resultado = crearSolicitud({
      id: 103,
      tienda: 'Unicentro',
      tipo: 'Otro tipo',
      descripcion: 'Novedad de prueba',
      prioridad: 'Alta',
    });

    assert.equal(resultado.ok, false);
    assert.equal(resultado.status, 400);
    assert.match(resultado.error, /Tipo inválido/);
  });

  it('Caso 4 (error): devuelve 409 cuando se intenta registrar un id duplicado', () => {
    crearSolicitud({
      id: 101,
      tienda: 'Santafé',
      tipo: 'Diferencia de inventario',
      descripcion: 'Faltan 5 unidades',
      prioridad: 'Alta',
    });

    const duplicado = crearSolicitud({
      id: 101,
      tienda: 'Santafé',
      tipo: 'Producto dañado',
      descripcion: 'Otro reporte con el mismo id',
      prioridad: 'Baja',
    });

    assert.equal(duplicado.ok, false);
    assert.equal(duplicado.status, 409);
    assert.match(duplicado.error, /Ya existe una solicitud con el id 101/);
  });

  it('Caso 5 (error): devuelve 400 si el filtro de prioridad no es válido', () => {
    const consulta = listarSolicitudes({ prioridad: 'Urgente' });

    assert.equal(consulta.ok, false);
    assert.equal(consulta.status, 400);
    assert.match(consulta.error, /Prioridad inválida/);
  });
});
