/* Admin: pestaña Encargos de Navidad (039). Solo el dueño (RLS).
 * admin.js llama a PMEncargosAdmin.iniciar(ctx), .mostrar() y .detener().
 * ctx = {cliente, toast, confirmar, sonar, alarma, estado} (funciones de admin.js).
 * Tablero con las mismas clases que Pedidos. La alarma se repite por los encargos
 * nuevos hasta que se abre la pestaña. */
(function () {
  'use strict';

  const CLAVE = 'encargos_navidad';
  const ETIQUETAS = { pendiente: 'Pendiente', confirmado: 'Confirmado', entregado: 'Entregado', cancelado: 'Cancelado' };
  const COLUMNAS = [['pendiente', 'Nuevos'], ['confirmado', 'Confirmados'], ['entregado', 'Entregados'], ['cancelado', 'Cancelados']];

  let ctx = null;
  let canal = null;
  let reloj = null;
  let lista = [];
  let vistos = null; // ids conocidos; null hasta la primera carga
  let configLista = false;
  const sinVer = new Set();   // encargos nuevos que todavía no se miraron
  const avisados = new Set(); // ya se les abrió el WhatsApp (resalta el paso siguiente)
  const abiertos = new Set(); // "Ítems" desplegados
  let modalidad = '';
  let canceladosAbierto = false;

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
    // Con la pestaña a la vista suena una vez; si no, queda repitiendo.
    if (!pestanaAbierta()) nuevos.forEach((e) => sinVer.add(e.id));
    if (!nuevos.length) ctx.alarma();
    else {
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

  // Montos siempre del encargo guardado. Sin texto si está cancelado o entregado.
  function mensajeWhatsapp(e) {
    if (e.estado === 'cancelado' || e.estado === 'entregado') return '';
    if (!e.sena_pagada) {
      return `¡Hola, ${e.cliente_nombre}! Te escribimos de Piedra Mora por tu encargo de Navidad ${e.numero}. Para reservarlo falta la seña de ${precio(e.sena)}. El alias es: `;
    }
    return `¡Hola, ${e.cliente_nombre}! Recibimos la seña de ${precio(e.sena)} de tu encargo ${e.numero}. El saldo es de ${precio(e.saldo)} y se paga al ${e.modalidad === 'retiro' ? 'retirar' : 'recibir'}.`;
  }

  function enlace(texto, clase, href) {
    const a = crear('a', clase, texto);
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  }

  async function pasar(e, destino) {
    let pregunta = null;
    if (destino === 'cancelado') pregunta = { titulo: 'Cancelar encargo', mensaje: `¿Cancelar ${e.numero}?`, textoConfirmar: 'Cancelar encargo', peligro: true };
    else if (destino === 'confirmado' && !e.sena_pagada) pregunta = { titulo: `Confirmar ${e.numero}`, mensaje: 'La seña figura sin pagar. ¿Confirmar igual?', textoConfirmar: 'Confirmar' };
    else if (destino === 'entregado') pregunta = { titulo: 'Marcar entregado', mensaje: `¿Marcar entregado ${e.numero}?`, textoConfirmar: 'Entregado' };
    if (pregunta && await ctx.confirmar({ textoCancelar: 'Volver', ...pregunta }) !== true) return;
    if (ctx) cambiar(e, { estado: destino });
  }

  // Orden fijo: WhatsApp → seña → Confirmar/Entregado; secundarios; Cancelar aparte.
  function accionesDe(e) {
    const acciones = crear('div', 'admin-pedido-tarjeta-acciones');
    const activo = e.estado === 'pendiente' || e.estado === 'confirmado';
    const paso = !activo ? ''
      : e.sena_pagada ? (e.estado === 'pendiente' ? 'confirmar' : 'entregar')
        : (avisados.has(e.id) || e.estado === 'confirmado' ? 'sena' : 'wsp');
    const clase = (nombre) => (paso === nombre ? 'btn-primario' : 'btn-secundario');

    const url = PM.urlWhatsappCliente(e.cliente_telefono);
    if (url) {
      const texto = mensajeWhatsapp(e);
      const wsp = enlace('WhatsApp', clase('wsp'), texto ? `${url}?text=${encodeURIComponent(texto)}` : url);
      wsp.addEventListener('click', () => { avisados.add(e.id); setTimeout(render, 0); });
      acciones.append(wsp);
    }
    if (e.estado !== 'cancelado' && !e.sena_pagada) {
      acciones.append(boton('Marcar seña pagada', clase('sena'), () => cambiar(e, { sena_pagada: true })));
    }
    if (e.estado === 'pendiente') acciones.append(boton('Confirmar', clase('confirmar'), () => pasar(e, 'confirmado')));
    if (e.estado === 'confirmado') acciones.append(boton('Entregado', clase('entregar'), () => pasar(e, 'entregado')));

    if (e.lat != null && e.lng != null) {
      acciones.append(enlace('Ver en mapa', 'btn-secundario', `https://www.google.com/maps/search/?api=1&query=${Number(e.lat)},${Number(e.lng)}`));
    }
    if (e.estado !== 'cancelado' && e.sena_pagada) {
      acciones.append(boton('Quitar seña pagada', 'btn-secundario', () => cambiar(e, { sena_pagada: false })));
    }
    if (e.estado === 'confirmado') acciones.append(boton('Volver a pendiente', 'btn-secundario', () => pasar(e, 'pendiente')));
    if (e.estado === 'cancelado') acciones.append(boton('Reabrir', 'btn-secundario', () => pasar(e, 'pendiente')));
    if (e.estado !== 'cancelado') acciones.append(boton('Cancelar', 'btn-peligro encargo-cancelar', () => pasar(e, 'cancelado')));
    return acciones;
  }

  function fila(clase, ...hijos) {
    const div = crear('div', clase);
    div.append(...hijos);
    return div;
  }

  function tarjeta(e) {
    const card = crear('article', `admin-pedido-tarjeta encargo-admin estado-${e.estado}`);
    const retiro = e.modalidad === 'retiro';
    card.append(
      fila('admin-pedido-tarjeta-top', crear('strong', 'admin-pedido-numero', e.numero), crear('span', 'admin-pedido-hora', fecha(e.created_at))),
      fila('admin-pedido-tarjeta-cliente', crear('span', 'admin-pedido-cliente', e.cliente_nombre), crear('span', 'admin-pedido-modalidad', retiro ? 'Retiro (coordinar)' : 'Delivery')),
      crear('p', '', PM.formatearTelefonoAR(e.cliente_telefono))
    );
    if (e.direccion) card.append(crear('p', '', e.direccion));
    card.append(
      crear('p', '', `Productos ${precio(e.total_productos)} · Seña ${precio(e.sena)}${retiro ? '' : ` · Envío ${precio(e.costo_envio)}`}`),
      crear('p', 'encargo-saldo', `${retiro ? 'Saldo al retirar' : 'Saldo al recibir'} ${precio(e.saldo)}`),
      crear('p', e.sena_pagada ? 'encargo-sena-ok' : 'encargo-sena-falta',
        e.sena_pagada ? `Seña pagada (${fecha(e.sena_pagada_en)})` : 'Seña sin pagar')
    );

    const items = Array.isArray(e.items) ? e.items : [];
    const detalle = crear('details', 'admin-pedido-resumen');
    detalle.open = abiertos.has(e.id);
    detalle.addEventListener('toggle', () => { if (detalle.open) abiertos.add(e.id); else abiertos.delete(e.id); });
    const ul = crear('ul');
    items.forEach((it) => ul.append(crear('li', '', `${it.cantidad} × ${it.nombre} — ${precio(it.subtotal)}`)));
    detalle.append(crear('summary', '', `Ítems (${items.length})`), ul);
    card.append(detalle);
    if (e.notas) card.append(crear('p', 'encargo-notas-admin', `Aclaraciones: ${e.notas}`));
    card.append(accionesDe(e));
    return card;
  }

  function columna([estado, titulo], visibles, unica) {
    const colapsable = estado === 'cancelado' && !unica;
    const colapsada = colapsable && !canceladosAbierto;
    const sec = crear('section', `admin-pedidos-columna columna-${estado}${colapsada ? ' colapsada' : ''}`);
    sec.dataset.columna = estado;
    const propios = visibles.filter((e) => e.estado === estado);
    const head = fila('admin-pedidos-columna-head',
      fila('admin-pedidos-columna-titulo', crear('h3', '', titulo), crear('span', 'admin-pedidos-contador', String(propios.length))));
    if (colapsable) {
      const alternar = () => { canceladosAbierto = !canceladosAbierto; render(); };
      const b = boton(colapsada ? '‹' : '✕', 'btn-icono admin-pedidos-colapsar', (ev) => { ev.stopPropagation(); alternar(); });
      b.setAttribute('aria-expanded', String(!colapsada));
      b.setAttribute('aria-label', `${colapsada ? 'Expandir' : 'Cerrar'} columna Cancelados`);
      head.append(b);
      if (colapsada) sec.addEventListener('click', alternar);
    }
    const cuerpo = crear('div', 'admin-pedidos-columna-cuerpo');
    propios.forEach((e) => cuerpo.append(tarjeta(e)));
    if (!propios.length) cuerpo.append(crear('p', 'admin-pedidos-vacio-columna', 'Sin encargos.'));
    sec.append(head, cuerpo);
    return sec;
  }

  function render() {
    const tableroEl = $('encargos-admin-lista');
    if (!tableroEl || !ctx) return;
    const filtro = $('encargos-filtro')?.value || '';
    const visibles = lista.filter((e) => !modalidad || e.modalidad === modalidad);
    const scrolls = new Map(Array.from(tableroEl.querySelectorAll('[data-columna]'),
      (c) => [c.dataset.columna, c.querySelector('.admin-pedidos-columna-cuerpo').scrollTop]));
    const scrollTablero = tableroEl.scrollLeft;
    tableroEl.textContent = '';
    COLUMNAS.filter(([estado]) => !filtro || estado === filtro)
      .forEach((c) => tableroEl.append(columna(c, visibles, !!filtro)));
    tableroEl.scrollLeft = scrollTablero;
    tableroEl.querySelectorAll('[data-columna]').forEach((c) => {
      c.querySelector('.admin-pedidos-columna-cuerpo').scrollTop = scrolls.get(c.dataset.columna) || 0;
    });
    ctx.estado($('encargos-lista-estado'), '');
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

  const pestanaAbierta = () => $('admin-vista-encargos')?.hidden === false;
  const porAtender = () => lista.filter((e) => sinVer.has(e.id) && e.estado === 'pendiente').length;

  function mostrar() {
    if (!ctx) return;
    sinVer.clear();
    ctx.alarma();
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
    sinVer.clear();
    avisados.clear();
    abiertos.clear();
    actualizarBadge();
    const contenedor = $('encargos-admin-lista');
    if (contenedor) contenedor.textContent = '';
  }

  $('encargos-config-form')?.addEventListener('submit', guardarConfig);
  $('encargos-filtro')?.addEventListener('change', render);
  document.querySelectorAll('[data-encargos-modalidad]').forEach((b) => b.addEventListener('click', () => {
    modalidad = b.dataset.encargosModalidad;
    document.querySelectorAll('[data-encargos-modalidad]').forEach((x) => x.classList.toggle('activa', x === b));
    render();
  }));
  $('btn-encargos-actualizar')?.addEventListener('click', cargar);

  window.PMEncargosAdmin = { iniciar, mostrar, detener, porAtender };
})();
