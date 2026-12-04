/* Encargos de Navidad (039). Apartado propio: carrito y pedido aparte de las sucursales.
 * Precios, seña, envío y cierre salen del servidor (encargos_estado, cotizar_encargo,
 * crear_encargo). Sin cupones. No se muestra ninguna dirección del local.
 * Usa de main.js: cargarConfigNube, obtenerClienteNube, conTiempoLimite,
 * formatearPrecioAR, bloquearScrollFondo, desbloquearScrollFondo, mostrarAvisoPM. */
(function () {
  'use strict';

  const CENTRO_CIUDAD = [-28.4686, -65.7795];
  const MAX_CANTIDAD = 20;

  const $ = (id) => document.getElementById(id);
  const panel = $('encargos-panel');
  if (!panel) return;

  let estado = null;
  const carrito = new Map(); // id de opción -> cantidad
  let punto = null;          // {lat, lng} marcado en el mapa
  let mapa = null;
  let marcador = null;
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
      $('encargos-entrada-texto').textContent =
        `Encargá hasta el ${diaMes(estado.cierre)} a las ${hora}. Entrega el ${diaMes(estado.entrega)} hasta el mediodía.`;
    }
  }

  /* ----- Productos ----- */
  function pintarProductos() {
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
    control.querySelector('button')?.focus();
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
      filaResumen(resumen, 'Saldo al recibir', precio(cotizacion.saldo), 'encargo-total');
    }
    $('encargos-resumen-aviso').textContent = aviso || '';
    actualizarEnviar();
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
  function marcar(lat, lng) {
    punto = { lat: Number(lat.toFixed(7)), lng: Number(lng.toFixed(7)) };
    if (mapa) {
      if (!marcador) marcador = L.marker([lat, lng]).addTo(mapa);
      else marcador.setLatLng([lat, lng]);
    }
    cotizar();
  }

  function prepararMapa() {
    if (typeof L === 'undefined') return;
    if (!mapa) {
      mapa = L.map('encargos-mapa', { scrollWheelZoom: false }).setView(CENTRO_CIUDAD, 13);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19, attribution: '&copy; OpenStreetMap'
      }).addTo(mapa);
      mapa.on('click', (e) => marcar(e.latlng.lat, e.latlng.lng));
    }
    requestAnimationFrame(() => mapa.invalidateSize());
  }

  function usarUbicacion() {
    if (!navigator.geolocation) return mostrarAvisoPM('Tu navegador no permite ubicarte. Marcá el punto en el mapa.');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        marcar(pos.coords.latitude, pos.coords.longitude);
        if (mapa) mapa.setView([punto.lat, punto.lng], 16);
      },
      () => mostrarAvisoPM('No pudimos ubicarte. Marcá el punto en el mapa.'),
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  function alCambiarModalidad() {
    const esDelivery = modalidad() === 'delivery';
    $('encargos-delivery').hidden = !esDelivery;
    $('encargos-retiro').hidden = modalidad() !== 'retiro';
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
      `Saldo al recibir: ${precio(enc.saldo)}`,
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
    filaResumen(datos, 'Saldo al recibir', precio(enc.saldo), 'encargo-total');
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
  }

  function vaciar() {
    carrito.clear();
    cotizacion = null;
    cotizacionToken++;
    intento = null;
    punto = null;
    if (marcador) { marcador.remove(); marcador = null; }
    $('encargos-form').reset();
    $('encargos-delivery').hidden = true;
    $('encargos-retiro').hidden = true;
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

  $('encargos-abrir')?.addEventListener('click', abrir);
  $('encargos-cerrar').addEventListener('click', cerrar);
  $('encargos-ok-listo').addEventListener('click', cerrar);
  $('encargos-ubicacion').addEventListener('click', usarUbicacion);
  $('encargos-form').addEventListener('submit', enviar);
  panel.querySelectorAll('input[name="encargo-modalidad"]').forEach((r) => r.addEventListener('change', alCambiarModalidad));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) cerrar();
  });

  consultarEstado();
})();
