/* Encargos de Navidad (039). Apartado propio: carrito y pedido aparte de las sucursales.
 * Precios, seña, envío y cierre salen del servidor (encargos_estado, cotizar_encargo,
 * crear_encargo). Sin cupones. No se muestra ninguna dirección del local.
 * Usa de main.js: cargarConfigNube, obtenerClienteNube, conTiempoLimite,
 * formatearPrecioAR, bloquearScrollFondo, desbloquearScrollFondo, mostrarAvisoPM. */
(function () {
  'use strict';

  const CENTRO_CIUDAD = [-28.4686, -65.7795];
  const MAX_CANTIDAD = 20;
  const MAX_KM = 50;         // más lejos que esto, la ubicación del equipo no sirve

  const $ = (id) => document.getElementById(id);
  const panel = $('encargos-panel');
  if (!panel) return;

  let estado = null;
  const carrito = new Map(); // id de opción -> cantidad
  let punto = null;          // {lat, lng} marcado en el mapa
  let mapa = null;
  let marcador = null;
  let borrador = null;       // punto elegido en pantalla completa, sin confirmar
  let mapaCompleto = false;
  let cotizacion = null;
  let cotizacionToken = 0;
  let relojCotizar = null;
  let enviando = false;
  let intento = null;        // {firma, key}: mismo pedido = misma clave (sin duplicados)
  let confirmadoId = null;
  let focoPrevio = null;

  const precio = (v) => formatearPrecioAR(Number(v) || 0);
  const diaMes = (iso) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ''));
    return m ? `${Number(m[3])}/${Number(m[2])}` : '';
  };

  function crear(tag, clase, texto) {
    const el = document.createElement(tag);
    if (clase) el.className = clase;
    if (texto !== undefined) el.textContent = texto;
    return el;
  }

  async function rpc(nombre, args) {
    await cargarConfigNube();
    const cliente = obtenerClienteNube();
    if (!cliente) throw new Error('Sin conexión');
    const { data, error } = await conTiempoLimite(cliente.rpc(nombre, args), 10000);
    if (error) throw error;
    return data;
  }

  const hayWhatsapp = () => !!estado && String(estado.whatsapp || '').length >= 10;
  const items = () => Array.from(carrito, ([id, cantidad]) => ({ id, cantidad }));
  const modalidad = () => panel.querySelector('input[name="encargo-modalidad"]:checked')?.value || '';

  /* ----- Entrada en la portada ----- */
  async function consultarEstado() {
    try {
      estado = await rpc('encargos_estado');
    } catch (error) {
      console.warn('Encargos no disponibles:', error.message || error);
      estado = null;
    }
    const entrada = $('encargos-entrada');
    if (!entrada) return;
    entrada.hidden = !(estado && estado.abierto);
    if (!entrada.hidden) {
      const hora = String(estado.cierre || '').slice(11, 16);
      // Franja fina: texto completo con fechas del servidor (pasa a dos líneas si hace falta, sin recortes).
      $('encargos-entrada-texto').textContent =
        `Hasta el ${diaMes(estado.cierre)} a las ${hora} · Entrega el ${diaMes(estado.entrega)} hasta el mediodía`;
      $('encargos-abrir').setAttribute('aria-label', 'Encargos de Navidad: ver y encargar');
    }
  }

  /* ----- Productos ----- */
  function pintarProductos() {
    pintarInfo();
    const lista = $('encargos-productos');
    lista.textContent = '';
    (estado.productos || []).forEach((prod) => {
      const card = crear('article', 'encargo-card');
      const img = crear('img', 'encargo-foto');
      img.src = PM.urlImagenSegura(prod.foto, 'assets/logo.webp');
      img.alt = prod.nombre || '';
      img.loading = 'lazy';
      const info = crear('div', 'encargo-info');
      info.append(crear('h3', '', prod.nombre), crear('p', 'encargo-desc', prod.descripcion));
      const opciones = crear('div', 'encargo-opciones');
      (prod.opciones || []).forEach((opc) => {
        const fila = crear('div', 'encargo-opcion');
        const rotulo = crear('span', 'encargo-opcion-rotulo');
        if (opc.etiqueta) rotulo.append(crear('span', '', opc.etiqueta));
        rotulo.append(crear('strong', '', precio(opc.precio)));
        const control = crear('div', 'encargo-control');
        control.dataset.opcion = opc.id;
        control.dataset.nombre = `${prod.nombre} ${opc.etiqueta || ''}`.trim();
        fila.append(rotulo, control);
        opciones.append(fila);
        if (opc.agotado) {
          carrito.delete(opc.id);
          control.append(crear('strong', 'encargo-agotado', 'Agotado'));
        } else {
          pintarControl(control);
        }
      });
      info.append(opciones);
      card.append(img, info);
      lista.append(card);
    });
  }

  function pintarInfo() {
    $('encargos-info-cierre').textContent =
      `Encargos hasta el ${diaMes(estado.cierre)} a las ${String(estado.cierre || '').slice(11, 16)}`;
    $('encargos-info-entrega').textContent = `Entrega el ${diaMes(estado.entrega)} hasta el mediodía`;
    pintarPago();
  }

  function pintarPago() {
    const sena = `Para reservar pagás una seña del ${Number(estado?.sena_porcentaje) || 40}% de los productos`;
    $('encargos-pago').textContent = modalidad() === 'retiro'
      ? `${sena}. El saldo se paga al retirar y el lugar lo coordinamos por WhatsApp.`
      : `${sena} (no incluye el envío). El saldo más el envío se paga al recibir.`;
  }

  const rotuloSaldo = (m) => (m === 'retiro' ? 'Saldo al retirar' : 'Saldo al recibir');

  /* ----- Barra fija (subtotal informativo; seña y total los calcula el servidor) ----- */
  function actualizarBarra() {
    const precios = new Map((estado?.productos || []).flatMap((p) => (p.opciones || []).map((o) => [o.id, Number(o.precio) || 0])));
    let cantidad = 0;
    let subtotal = 0;
    carrito.forEach((n, id) => { cantidad += n; subtotal += n * (precios.get(id) || 0); });
    $('encargos-barra-cantidad').textContent = `${cantidad} ${cantidad === 1 ? 'producto' : 'productos'}`;
    $('encargos-barra-total').textContent = `Subtotal ${precio(subtotal)}`;
    ubicarBarra();
  }

  // Se esconde sin productos, en la confirmación, al llegar al resumen y mientras se escribe.
  function ubicarBarra() {
    const escribiendo = !!document.activeElement?.matches?.('#encargos-form input:not([type="radio"]), #encargos-form textarea');
    const enResumen = $('encargos-resumen').getBoundingClientRect().top < panel.clientHeight - 90;
    $('encargos-barra').hidden = !carrito.size || $('encargos-compra').hidden || escribiendo || enResumen;
  }

  const sinMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function verEncargo() {
    $('encargos-form').scrollIntoView({ behavior: sinMovimiento() ? 'auto' : 'smooth', block: 'start' });
    panel.querySelector('input[name="encargo-modalidad"]')?.focus({ preventScroll: true });
  }

  function boton(texto, etiqueta, alTocar) {
    const b = crear('button', 'encargo-btn', texto);
    b.type = 'button';
    b.setAttribute('aria-label', etiqueta);
    b.addEventListener('click', alTocar);
    return b;
  }

  function pintarControl(control) {
    const id = control.dataset.opcion;
    const nombre = control.dataset.nombre;
    const cantidad = carrito.get(id) || 0;
    control.textContent = '';
    if (!cantidad) {
      const agregar = boton('+ Agregar', `Agregar ${nombre}`, () => cambiar(control, 1));
      agregar.classList.add('encargo-btn-agregar');
      control.append(agregar);
      return;
    }
    control.append(
      boton('−', `Quitar uno de ${nombre}`, () => cambiar(control, -1)),
      crear('span', 'encargo-cantidad', String(cantidad)),
      boton('+', `Sumar uno de ${nombre}`, () => cambiar(control, 1))
    );
  }

  function cambiar(control, delta) {
    const id = control.dataset.opcion;
    const nueva = Math.min(MAX_CANTIDAD, Math.max(0, (carrito.get(id) || 0) + delta));
    if (nueva) carrito.set(id, nueva);
    else carrito.delete(id);
    pintarControl(control);
    control.classList.remove('encargo-pop');
    void control.offsetWidth; // reinicia la animación
    control.classList.add('encargo-pop');
    control.querySelector('button')?.focus({ preventScroll: true });
    cotizar();
  }

  /* ----- Resumen (siempre calculado por el servidor) ----- */
  function filaResumen(lista, rotulo, valor, clase) {
    const fila = crear('div', clase || '');
    fila.append(crear('dt', '', rotulo), crear('dd', '', valor));
    lista.append(fila);
  }

  function pintarResumen(aviso) {
    const resumen = $('encargos-resumen');
    resumen.textContent = '';
    if (!carrito.size) aviso = 'Agregá al menos un producto.';
    if (cotizacion && !aviso) {
      (cotizacion.items || []).forEach((it) =>
        filaResumen(resumen, `${it.cantidad} × ${it.nombre}`, precio(it.subtotal)));
      filaResumen(resumen, 'Total de productos', precio(cotizacion.total_productos), 'encargo-total');
      filaResumen(resumen, 'Seña para reservar', precio(cotizacion.sena), 'encargo-sena');
      if (modalidad() === 'delivery') filaResumen(resumen, 'Envío', precio(cotizacion.costo_envio));
      filaResumen(resumen, rotuloSaldo(modalidad()), precio(cotizacion.saldo), 'encargo-total');
    }
    $('encargos-resumen-aviso').textContent = aviso || '';
    actualizarEnviar();
    actualizarBarra();
  }

  function actualizarEnviar() {
    const b = $('encargos-enviar');
    b.hidden = !hayWhatsapp();
    b.disabled = enviando || !cotizacion || !carrito.size;
    b.textContent = enviando ? 'Enviando…' : 'Confirmar encargo';
    $('encargos-sin-whatsapp').hidden = hayWhatsapp();
  }

  function cotizar() {
    const token = ++cotizacionToken;
    cotizacion = null;
    clearTimeout(relojCotizar);
    if (!carrito.size) return pintarResumen();
    if (!modalidad()) return pintarResumen('Elegí delivery o retiro para ver el total.');
    if (modalidad() === 'delivery' && !punto) return pintarResumen('Marcá en el mapa dónde entregamos.');
    pintarResumen('Calculando…');
    relojCotizar = setTimeout(async () => {
      try {
        const data = await rpc('cotizar_encargo', {
          p_items: items(), p_modalidad: modalidad(),
          p_lat: punto ? punto.lat : null, p_lng: punto ? punto.lng : null
        });
        if (token !== cotizacionToken) return;
        cotizacion = data;
        pintarResumen();
      } catch (error) {
        if (token !== cotizacionToken) return;
        pintarResumen(error.code === 'P0001' ? error.message : 'No pudimos calcular el total. Revisá tu conexión.');
      }
    }, 350);
  }

  /* ----- Mapa de entrega ----- */
  function pintarMarcador(p) {
    if (!mapa) return;
    if (!p) {
      if (marcador) { marcador.remove(); marcador = null; }
    } else if (!marcador) marcador = L.marker([p.lat, p.lng]).addTo(mapa);
    else marcador.setLatLng([p.lat, p.lng]);
  }

  const redondear = (lat, lng) => ({ lat: Number(lat.toFixed(7)), lng: Number(lng.toFixed(7)) });

  function guardarPunto(p) {
    punto = p;
    pintarMarcador(p);
    $('encargos-mapa-estado').textContent = 'Ubicación marcada.';
    cotizar();
  }

  // En pantalla completa el punto queda como borrador hasta "Confirmar ubicación".
  function elegir(p) {
    if (!mapaCompleto) return guardarPunto(p);
    borrador = p;
    pintarMarcador(p);
    $('encargos-mapa-aviso').textContent = '';
    $('encargos-mapa-confirmar').disabled = false;
  }

  // Leaflet se baja recién acá; si ya está, todo pasa en el momento.
  function prepararMapa() {
    PM.conMapa($('encargos-mapa'), {
      error: 'No pudimos cargar el mapa. Reintentá o tocá «Usar mi ubicación».',
      listo: crearMapa
    });
  }

  function crearMapa() {
    if (panel.hidden || $('encargos-delivery').hidden) return; // se cerró mientras cargaba
    const nuevo = !mapa;
    if (nuevo) {
      mapa = L.map('encargos-mapa', { scrollWheelZoom: false }).setView(CENTRO_CIUDAD, 13);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19, attribution: '&copy; OpenStreetMap'
      }).addTo(mapa);
      mapa.on('click', (e) => { if (mapaCompleto) elegir(redondear(e.latlng.lat, e.latlng.lng)); });
      pintarMarcador(punto); // "Usar mi ubicación" pudo marcarlo antes de que existiera el mapa
    }
    requestAnimationFrame(() => (nuevo && punto ? centrarMapa() : mapa.invalidateSize()));
  }

  function centrarMapa() {
    if (!mapa) return;
    mapa.invalidateSize();
    if (punto) mapa.setView([punto.lat, punto.lng], 16);
    else mapa.setView(CENTRO_CIUDAD, 13);
  }

  function abrirMapa() {
    prepararMapa();
    if (!mapa || mapaCompleto) return;
    mapaCompleto = true;
    borrador = punto;
    $('encargos-mapa-caja').classList.add('encargos-mapa-completa');
    $('encargos-mapa-aviso').textContent = 'Tocá el mapa para marcar el punto.';
    $('encargos-mapa-confirmar').disabled = !borrador;
    mapa.scrollWheelZoom.enable();
    history.pushState({ pmMapaEncargo: true }, '');
    centrarMapa();
    $('encargos-mapa-cerrar').focus({ preventScroll: true });
  }

  // Consume la entrada del historial; el cierre real ocurre en popstate.
  function cerrarMapa() {
    if (mapaCompleto) history.back();
  }

  function confirmarMapa() {
    if (!mapaCompleto || !borrador) return;
    guardarPunto(borrador);
    cerrarMapa();
  }

  function salirDelMapa() {
    mapaCompleto = false;
    borrador = null;
    $('encargos-mapa-caja').classList.remove('encargos-mapa-completa');
    mapa.scrollWheelZoom.disable();
    pintarMarcador(punto);
    centrarMapa();
    $('encargos-mapa-abrir').focus({ preventScroll: true });
  }

  function avisarMapa(texto) {
    $(mapaCompleto ? 'encargos-mapa-aviso' : 'encargos-mapa-estado').textContent = texto;
  }

  function usarUbicacion() {
    if (!navigator.geolocation) return avisarMapa('Tu navegador no permite ubicarte. Marcá el punto en el mapa.');
    avisarMapa('Buscando tu ubicación…');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        if (calcularDistanciaKm(CENTRO_CIUDAD[0], CENTRO_CIUDAD[1], latitude, longitude) > MAX_KM) {
          if (mapa) mapa.setView(CENTRO_CIUDAD, 13);
          return avisarMapa('Parece que estás lejos de Catamarca. Marcá en el mapa dónde entregamos.');
        }
        const p = redondear(latitude, longitude);
        elegir(p);
        if (mapa) mapa.setView([p.lat, p.lng], 16);
      },
      () => avisarMapa('No pudimos ubicarte. Marcá el punto en el mapa.'),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  function alCambiarModalidad() {
    const esDelivery = modalidad() === 'delivery';
    $('encargos-delivery').hidden = !esDelivery;
    pintarPago();
    if (esDelivery) prepararMapa();
    cotizar();
  }

  /* ----- Envío ----- */
  function error(texto) {
    const el = $('encargos-error');
    el.textContent = texto || '';
    el.hidden = !texto;
    if (texto) el.scrollIntoView({ block: 'center' });
  }

  function nuevoUuid() {
    if (window.crypto?.randomUUID) return window.crypto.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const n = Math.floor(Math.random() * 16);
      return (c === 'x' ? n : (n & 0x3) | 0x8).toString(16);
    });
  }

  async function enviar(evento) {
    evento.preventDefault();
    if (enviando || !carrito.size || !hayWhatsapp()) return;
    error('');
    const nombre = $('encargo-nombre').value.trim();
    const telefono = PM.normalizarTelefonoAR($('encargo-telefono').value);
    const direccion = $('encargo-direccion').value.trim();
    if (nombre.length < 2) return error('Ingresá tu nombre.');
    if (!telefono) return error('Ingresá código de área y número, sin 0 ni 15.');
    if (!modalidad()) return error('Elegí delivery o retiro.');
    if (modalidad() === 'delivery') {
      if (direccion.length < 5) return error('Escribí la dirección de entrega.');
      if (!punto) return error('Marcá en el mapa dónde entregamos.');
    }
    if (!cotizacion) return error('Esperá a que se calcule el total.');

    const esDelivery = modalidad() === 'delivery';
    const datos = {
      p_cliente_nombre: nombre,
      p_cliente_telefono: telefono,
      p_items: items(),
      p_modalidad: modalidad(),
      p_direccion: esDelivery ? direccion : null,
      p_lat: esDelivery ? punto.lat : null,
      p_lng: esDelivery ? punto.lng : null,
      p_notas: $('encargo-notas').value.trim() || null
    };
    const firma = JSON.stringify(datos);
    if (!intento || intento.firma !== firma) intento = { firma, key: nuevoUuid() };

    enviando = true;
    actualizarEnviar();
    try {
      const encargo = await rpc('crear_encargo', { ...datos, p_idempotency_key: intento.key });
      mostrarConfirmacion(encargo, nombre);
    } catch (e) {
      console.warn('No se pudo crear el encargo:', e);
      error(e.code === 'P0001' ? e.message : 'No pudimos enviar el encargo. Revisá tu conexión y probá de nuevo.');
    } finally {
      enviando = false;
      actualizarEnviar();
    }
  }

  // Sin direcciones ni alias: el alias lo manda el local por WhatsApp.
  function mensajeWhatsapp(enc, nombre) {
    const lineas = [
      `Hola, hice un encargo de Navidad: ${enc.numero}`,
      `Nombre: ${nombre}`,
      '',
      ...(enc.items || []).map((it) => `${it.cantidad} x ${it.nombre} - ${precio(it.subtotal)}`),
      '',
      `Total de productos: ${precio(enc.total_productos)}`,
      `Seña: ${precio(enc.sena)}`
    ];
    if (enc.modalidad === 'delivery') lineas.push(`Envío: ${precio(enc.costo_envio)}`);
    lineas.push(
      `${rotuloSaldo(enc.modalidad)}: ${precio(enc.saldo)}`,
      enc.modalidad === 'delivery'
        ? `Delivery el ${diaMes(enc.fecha_entrega)} hasta el mediodía.`
        : `Retiro el ${diaMes(enc.fecha_entrega)} hasta el mediodía, a coordinar.`,
      '¿Me pasás el alias para la seña?'
    );
    return lineas.join('\n');
  }

  function mostrarConfirmacion(enc, nombre) {
    $('encargos-ok-numero').textContent = enc.numero;
    const datos = $('encargos-ok-datos');
    datos.textContent = '';
    (enc.items || []).forEach((it) => filaResumen(datos, `${it.cantidad} × ${it.nombre}`, precio(it.subtotal)));
    filaResumen(datos, 'Total de productos', precio(enc.total_productos), 'encargo-total');
    filaResumen(datos, 'Seña', precio(enc.sena), 'encargo-sena');
    if (enc.modalidad === 'delivery') filaResumen(datos, 'Envío', precio(enc.costo_envio));
    filaResumen(datos, rotuloSaldo(enc.modalidad), precio(enc.saldo), 'encargo-total');
    $('encargos-ok-entrega').textContent = enc.modalidad === 'delivery'
      ? `Te lo llevamos el ${diaMes(enc.fecha_entrega)} hasta el mediodía.`
      : `Retirás el ${diaMes(enc.fecha_entrega)} hasta el mediodía. Coordinamos el retiro por WhatsApp.`;
    $('encargos-ok-wsp').href =
      `https://wa.me/549${PM.normalizarTelefonoAR(estado.whatsapp) || estado.whatsapp}?text=${encodeURIComponent(mensajeWhatsapp(enc, nombre))}`;

    $('encargos-compra').hidden = true;
    $('encargos-ok').hidden = false;
    panel.scrollTop = 0;
    $('encargos-ok-wsp').focus();

    // Una vez por encargo (un reintento devuelve el mismo id).
    if (confirmadoId !== enc.id) {
      confirmadoId = enc.id;
      window.PMNavidad?.lanzarTrineo();
    }
    vaciar();
    actualizarBarra();
  }

  function vaciar() {
    carrito.clear();
    cotizacion = null;
    cotizacionToken++;
    intento = null;
    punto = null;
    pintarMarcador(null);
    $('encargos-mapa-estado').textContent = '';
    $('encargos-form').reset();
    $('encargos-delivery').hidden = true;
  }

  /* ----- Panel ----- */
  async function abrir() {
    focoPrevio = document.activeElement;
    await consultarEstado();
    if (!estado || !estado.abierto) return mostrarAvisoPM('Los encargos de Navidad están cerrados.');
    error('');
    $('encargos-compra').hidden = false;
    $('encargos-ok').hidden = true;
    pintarProductos();
    panel.hidden = false;
    panel.scrollTop = 0;
    actualizarBarra();
    bloquearScrollFondo();
    if (modalidad() === 'delivery') prepararMapa();
    cotizar();
    $('encargos-cerrar').focus();
  }

  function cerrar() {
    panel.hidden = true;
    desbloquearScrollFondo();
    focoPrevio?.focus?.();
  }

  $('encargos-abrir')?.addEventListener('click', () => {
    try { trackearClicPortada('encargos', sucursalPortada()); } catch (e) { /* sin analítica */ }
  });
  $('encargos-abrir')?.addEventListener('click', abrir);
  $('encargos-cerrar').addEventListener('click', cerrar);
  $('encargos-ok-listo').addEventListener('click', cerrar);
  $('encargos-ubicacion').addEventListener('click', usarUbicacion);
  $('encargos-mapa-ubicacion').addEventListener('click', usarUbicacion);
  $('encargos-mapa-abrir').addEventListener('click', abrirMapa);
  $('encargos-mapa-cerrar').addEventListener('click', cerrarMapa);
  $('encargos-mapa-confirmar').addEventListener('click', confirmarMapa);
  // "Atrás" del celular, "Cerrar", "Confirmar" y Esc terminan todos acá.
  window.addEventListener('popstate', () => { if (mapaCompleto) salirDelMapa(); });
  $('encargos-barra-ver').addEventListener('click', verEncargo);
  panel.addEventListener('scroll', ubicarBarra, { passive: true });
  $('encargos-form').addEventListener('focusin', ubicarBarra);
  $('encargos-form').addEventListener('focusout', () => setTimeout(ubicarBarra, 100));
  window.addEventListener('resize', () => { if (!panel.hidden) ubicarBarra(); });
  $('encargos-form').addEventListener('submit', enviar);
  panel.querySelectorAll('input[name="encargo-modalidad"]').forEach((r) => r.addEventListener('change', alCambiarModalidad));
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || panel.hidden) return;
    if (mapaCompleto) cerrarMapa();
    else cerrar();
  });

  consultarEstado();
  // Si se cierra mientras la página está abierta, la franja se va sola: se re-consulta al volver a la pestaña
  // y cada 5 minutos con la pestaña a la vista.
  document.addEventListener('visibilitychange', () => { if (!document.hidden) consultarEstado(); });
  setInterval(() => { if (!document.hidden) consultarEstado(); }, 5 * 60 * 1000);
})();
