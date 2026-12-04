/* Admin: pestaña Encargos de Navidad (039). Solo el dueño (RLS).
 * admin.js llama a PMEncargosAdmin.iniciar(ctx), .mostrar() y .detener().
 * ctx = {cliente, toast, confirmar, sonar, estado} (funciones de admin.js). */
(function () {
  'use strict';

  const CLAVE = 'encargos_navidad';
  const ETIQUETAS = { pendiente: 'Pendiente', confirmado: 'Confirmado', entregado: 'Entregado', cancelado: 'Cancelado' };
  // Mismas transiciones que valida el trigger de la 039.
  const ACCIONES = {
    pendiente: [['confirmado', 'Confirmar'], ['cancelado', 'Cancelar']],
    confirmado: [['entregado', 'Marcar entregado'], ['pendiente', 'Volver a pendiente'], ['cancelado', 'Cancelar']],
    entregado: [['cancelado', 'Cancelar']],
    cancelado: [['pendiente', 'Reabrir']]
  };

  let ctx = null;
  let canal = null;
  let reloj = null;
  let lista = [];
  let vistos = null; // ids conocidos; null hasta la primera carga
  let configLista = false;

  const $ = (id) => document.getElementById(id);
  const precio = (v) => '$' + Number(v || 0).toLocaleString('es-AR');
  const fecha = (iso) => new Date(iso).toLocaleString('es-AR', {
    timeZone: 'America/Argentina/Buenos_Aires', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false
  });

  function crear(tag, clase, texto) {
    const el = document.createElement(tag);
    if (clase) el.className = clase;
    if (texto !== undefined) el.textContent = texto;
    return el;
  }

  function actualizarBadge() {
    const badge = $('encargos-badge');
    if (!badge) return;
    const n = lista.filter((e) => e.estado === 'pendiente').length;
    badge.textContent = String(n);
    badge.hidden = n === 0;
  }

  async function cargar() {
    if (!ctx) return;
    const { data, error } = await ctx.cliente
      .from('encargos')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(500);
    if (!ctx) return;
    if (error) {
      console.warn('No se pudieron cargar los encargos:', error);
      ctx.estado($('encargos-lista-estado'), 'No se pudieron cargar los encargos. ¿Está aplicada la migración 039?', 'error');
      return;
    }
    const nuevos = vistos ? data.filter((e) => !vistos.has(e.id)) : [];
    vistos = new Set(data.map((e) => e.id));
    lista = data;
    actualizarBadge();
    render();
    if (nuevos.length) {
      ctx.sonar();
      ctx.toast(`Encargo nuevo: ${nuevos.map((e) => e.numero).join(', ')}`);
    }
  }

  async function cambiar(encargo, cambios) {
    const { error } = await ctx.cliente.from('encargos').update(cambios).eq('id', encargo.id).select('id').single();
    if (error) {
      console.warn('No se pudo actualizar el encargo:', error);
      // P0001: mensaje propio del servidor (transición o cupo).
      ctx.toast(error.code === 'P0001' ? error.message : 'No se pudo actualizar el encargo.', 'error');
    }
    await cargar();
  }

  function boton(texto, clase, alTocar) {
    const b = crear('button', clase, texto);
    b.type = 'button';
    b.addEventListener('click', alTocar);
    return b;
  }

  function tarjeta(e) {
    const card = crear('article', 'admin-card encargo-admin');
    card.dataset.estado = e.estado;
    card.append(crear('h3', '', `${e.numero} · ${ETIQUETAS[e.estado] || e.estado}`));
    card.append(crear('p', 'admin-ayuda', `Pedido el ${fecha(e.created_at)} · ${e.modalidad === 'delivery' ? 'Delivery' : 'Retiro (coordinar)'}`));
    card.append(crear('p', '', `${e.cliente_nombre} · ${PM.formatearTelefonoAR(e.cliente_telefono)}`));
    if (e.direccion) card.append(crear('p', '', e.direccion));

    const items = crear('ul', '');
    (Array.isArray(e.items) ? e.items : []).forEach((it) =>
      items.append(crear('li', '', `${it.cantidad} × ${it.nombre} — ${precio(it.subtotal)}`)));
    card.append(items);
    if (e.notas) card.append(crear('p', '', `Aclaraciones: ${e.notas}`));
    card.append(crear('p', '', `Productos ${precio(e.total_productos)} · Seña ${precio(e.sena)} · Envío ${precio(e.costo_envio)} · Saldo al recibir ${precio(e.saldo)}`));
    card.append(crear('p', e.sena_pagada ? 'encargo-sena-ok' : 'encargo-sena-falta',
      e.sena_pagada ? `Seña pagada (${fecha(e.sena_pagada_en)})` : 'Seña sin pagar'));

    const acciones = crear('div', 'admin-pedidos-acciones');
    const wsp = crear('a', 'btn-secundario', 'WhatsApp');
    wsp.href = PM.urlWhatsappCliente(e.cliente_telefono);
    wsp.target = '_blank';
    wsp.rel = 'noopener';
    acciones.append(wsp);
    if (e.lat != null && e.lng != null) {
      const mapa = crear('a', 'btn-secundario', 'Ver en mapa');
      mapa.href = `https://www.google.com/maps/search/?api=1&query=${Number(e.lat)},${Number(e.lng)}`;
      mapa.target = '_blank';
      mapa.rel = 'noopener';
      acciones.append(mapa);
    }
    if (e.estado !== 'cancelado') {
      acciones.append(boton(e.sena_pagada ? 'Quitar seña pagada' : 'Marcar seña pagada',
        e.sena_pagada ? 'btn-secundario' : 'btn-primario',
        () => cambiar(e, { sena_pagada: !e.sena_pagada })));
    }
    (ACCIONES[e.estado] || []).forEach(([destino, texto]) => {
      acciones.append(boton(texto, 'btn-secundario', async () => {
        if (destino === 'cancelado' || destino === 'entregado') {
          const ok = await ctx.confirmar({
            titulo: texto, mensaje: `¿${texto} el encargo ${e.numero}?`,
            textoConfirmar: 'Sí', textoCancelar: 'No', peligro: destino === 'cancelado'
          });
          if (ok !== true) return;
        }
        cambiar(e, { estado: destino });
      }));
    });
    card.append(acciones);
    return card;
  }

  function render() {
    const contenedor = $('encargos-admin-lista');
    if (!contenedor || !ctx) return;
    const filtro = $('encargos-filtro')?.value || '';
    const visibles = lista.filter((e) => !filtro || e.estado === filtro);
    contenedor.textContent = '';
    visibles.forEach((e) => contenedor.append(tarjeta(e)));
    ctx.estado($('encargos-lista-estado'), visibles.length ? '' : 'No hay encargos.');
  }

  /* ----- Configuración ----- */
  const opcionesDe = (v) => (v.productos || []).flatMap((p) =>
    (p.opciones || []).map((o) => [o, `${p.nombre} ${o.etiqueta || ''}`.trim()]));

  function reservados(id) {
    return lista.filter((e) => e.estado !== 'cancelado')
      .flatMap((e) => e.items || [])
      .reduce((s, it) => s + (it.id === id ? Number(it.cantidad) || 0 : 0), 0);
  }

  function pintarCupos(v) {
    const cont = $('encargos-cupos');
    cont.textContent = '';
    opcionesDe(v).forEach(([opc, nombre]) => {
      const campo = crear('label', 'admin-campo');
      const input = crear('input');
      input.type = 'number';
      input.min = '0';
      input.step = '1';
      input.placeholder = 'Sin límite';
      input.value = opc.cupo ?? '';
      input.dataset.cupo = opc.id;
      campo.append(crear('span', '', `${nombre} (reservados: ${reservados(opc.id)})`), input);
      cont.append(campo);
    });
  }

  async function leerConfig() {
    const { data, error } = await ctx.cliente.from('config_negocio').select('valor').eq('clave', CLAVE).maybeSingle();
    if (error) throw error;
    return data ? data.valor : null;
  }

  async function cargarConfig() {
    const salida = $('encargos-config-estado');
    const guardar = $('btn-encargos-guardar');
    guardar.disabled = true;
    configLista = false;
    try {
      const v = await leerConfig();
      if (!v) return ctx.estado(salida, 'Falta aplicar la migración 039 en la base.', 'error');
      $('encargos-activo').checked = v.activo === true;
      $('encargos-cierre').value = String(v.cierre || '').slice(0, 16);
      $('encargos-whatsapp').value = v.whatsapp || '';
      $('encargos-envio-cerca').value = v.envio_cerca;
      $('encargos-envio-lejos').value = v.envio_lejos;
      $('encargos-cuadras').value = v.cuadras_cerca;
      pintarCupos(v);
      configLista = true;
      guardar.disabled = false;
      ctx.estado(salida, '');
    } catch (error) {
      console.warn('No se pudo leer la configuración de encargos:', error);
      ctx.estado(salida, 'No se pudo leer la configuración. Volvé a abrir la pestaña.', 'error');
    }
  }

  async function guardarConfig(evento) {
    evento.preventDefault();
    if (!ctx || !configLista) return;
    const salida = $('encargos-config-estado');
    const escrito = $('encargos-whatsapp').value.trim();
    const whatsapp = escrito ? PM.normalizarTelefonoAR(escrito) : '';
    if (whatsapp === null) return ctx.estado(salida, 'WhatsApp: código de área y número, sin 0 ni 15.', 'error');
    const cierre = $('encargos-cierre').value;
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(cierre)) return ctx.estado(salida, 'Completá fecha y hora de cierre.', 'error');
    const numeros = ['encargos-envio-cerca', 'encargos-envio-lejos', 'encargos-cuadras'].map((id) => $(id).value.trim());
    if (numeros.some((n) => !/^\d+$/.test(n))) return ctx.estado(salida, 'Envío y cuadras: solo números enteros.', 'error');

    const cupos = new Map();
    for (const input of $('encargos-cupos').querySelectorAll('input')) {
      const texto = input.value.trim();
      if (input.validity.badInput || (texto && !/^\d+$/.test(texto))) return ctx.estado(salida, 'Cupo: número entero o vacío.', 'error');
      cupos.set(input.dataset.cupo, texto ? Number(texto) : null);
    }

    ctx.estado(salida, 'Guardando...');
    try {
      const actual = await leerConfig(); // conserva productos y precios
      if (!actual) throw new Error('Sin configuración');
      const valor = {
        ...actual,
        activo: $('encargos-activo').checked,
        cierre,
        whatsapp,
        envio_cerca: Number(numeros[0]),
        envio_lejos: Number(numeros[1]),
        cuadras_cerca: Number(numeros[2])
      };
      opcionesDe(valor).forEach(([opc]) => {
        if (cupos.has(opc.id)) opc.cupo = cupos.get(opc.id);
      });
      const { error } = await ctx.cliente.from('config_negocio').upsert([{ clave: CLAVE, valor }], { onConflict: 'clave' });
      if (error) throw error;
      $('encargos-whatsapp').value = whatsapp;
      ctx.estado(salida, !valor.activo ? 'Guardado. El apartado está oculto.'
        : (whatsapp ? 'Guardado. El apartado está a la vista hasta el cierre.'
          : 'Guardado, pero sin WhatsApp no se pueden enviar encargos.'), 'ok');
    } catch (error) {
      console.warn('No se pudo guardar la configuración de encargos:', error);
      ctx.estado(salida, 'No se pudo guardar. Probá de nuevo.', 'error');
    }
  }

  /* ----- Ciclo de vida ----- */
  function iniciar(contexto) {
    if (ctx) return;
    ctx = contexto;
    cargar();
    canal = ctx.cliente
      .channel('admin-encargos')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'encargos' }, () => cargar())
      .subscribe();
    reloj = setInterval(cargar, 60000);
  }

  function mostrar() {
    if (!ctx) return;
    cargarConfig();
    cargar();
  }

  function detener() {
    if (canal && ctx) ctx.cliente.removeChannel(canal);
    if (reloj) clearInterval(reloj);
    canal = null;
    reloj = null;
    ctx = null;
    lista = [];
    vistos = null;
    actualizarBadge();
    const contenedor = $('encargos-admin-lista');
    if (contenedor) contenedor.textContent = '';
  }

  $('encargos-config-form')?.addEventListener('submit', guardarConfig);
  $('encargos-filtro')?.addEventListener('change', render);
  $('btn-encargos-actualizar')?.addEventListener('click', cargar);

  window.PMEncargosAdmin = { iniciar, mostrar, detener };
})();
