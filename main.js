/* ===== Íconos reutilizables ===== */

const ICONOS = {
  whatsapp: `<svg class="icono-btn" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.9 0-2.65-1.03-5.14-2.9-7.01A9.87 9.87 0 0 0 12.04 2Zm0 18.12h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 0 1-1.26-4.39c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.55-3.7 8.24-8.24 8.24Zm4.52-6.17c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.13-.17.24-.64.8-.78.96-.14.17-.29.19-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.24-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.24-.86.85-.86 2.06 0 1.22.88 2.4 1 2.56.12.17 1.74 2.66 4.22 3.73.59.25 1.05.4 1.41.52.59.19 1.13.16 1.55.1.47-.07 1.46-.6 1.67-1.17.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>`,
  telefono: `<svg class="icono-btn" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13 1 .36 1.98.68 2.92a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.16-1.16a2 2 0 0 1 2.11-.45c.94.32 1.92.55 2.92.68A2 2 0 0 1 22 16.92Z" />
    </svg>`,
  pedix: `<svg class="icono-btn" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="8" width="18" height="12" rx="2" />
      <path d="M8 8V6a4 4 0 0 1 8 0v2" />
      <path d="M8 12h8" />
    </svg>`,
  pedidosya: `<svg class="icono-btn" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 3h2l.4 2M7 13h10l4-8H5.4" />
      <circle cx="9" cy="21" r="1.5" />
      <circle cx="18" cy="21" r="1.5" />
    </svg>`,
  maps: `<svg class="icono-btn" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>`
};

const ICONO_ESTRELLA = `<svg class="icono-mini" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.5l2.9 6.06 6.6.82-4.87 4.6 1.27 6.6L12 17.5l-5.9 3.08 1.27-6.6-4.87-4.6 6.6-.82L12 2.5z" />
  </svg>`;

const ICONO_UBICACION = `<svg class="icono-info" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>`;

const ICONO_RELOJ = `<svg class="icono-info" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.5 2" />
  </svg>`;

// Íconos del cartel de modalidades (SVG de trazo; heredan el color del texto).
const ICONO_MOTO = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false"><circle cx="5" cy="17" r="2.6"/><circle cx="19" cy="17" r="2.6"/><path d="M5 17h5l3-6.5h3.5M13 10.5 15.5 17M16.5 10.5 15 7h-2.5M7 10.5h3"/></svg>`;
const ICONO_LOCAL = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M4 10h16l-1.2-5H5.2zM5 10v9h14v-9M10 19v-5h4v5"/></svg>`;
const ICONO_PUNTO = `<svg class="icono-punto" viewBox="0 0 8 8" aria-hidden="true"><circle cx="4" cy="4" r="4" /></svg>`;

const ICONOS_EXTRAS = {
  queso: '🧀',
  cheddar: '🧀',
  muzzarella: '🧀',
  panceta: '🥓',
  bacon: '🥓',
  huevo: '🍳',
  carne: '🥩',
  bife: '🥩',
  medallon: '🥩',
  papas: '🍟',
  aceituna: '🫒',
  cebolla: '🧅',
  palmito: '🌴',
  pollo: '🍗'
};

const ICONO_TACHO = `<svg class="icono-tacho-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M3 6h18"></path>
  <path d="M8 6V4h8v2"></path>
  <path d="M19 6l-1 14H6L5 6"></path>
  <path d="M10 11v6"></path>
  <path d="M14 11v6"></path>
</svg>`;

function obtenerIconoExtra(nombre) {
  const nombreMinus = nombre.toLowerCase();
  for (const [clave, icono] of Object.entries(ICONOS_EXTRAS)) {
    if (nombreMinus.includes(clave)) return icono;
  }
  return '➕';
}

const CATEGORIAS_SOLO_PAN = new Set(['lomo', 'milanesa']);
const OPCIONES_PAN_PREDETERMINADAS = [
  { id: 'pan_frances', nombre: 'Pan francés', precio: 0 },
  { id: 'pan_arabe', nombre: 'Pan árabe', precio: 0 }
];

function obtenerCategoriaId(prod) {
  return String(prod && prod.categoria ? prod.categoria : '').trim().toLowerCase();
}

function esCategoriaPizza(prod) {
  return obtenerCategoriaId(prod) === 'pizza';
}

function esCategoriaPromo(prod) {
  return obtenerCategoriaId(prod) === 'promo';
}

// Producto de la categoría Promos fuera de fecha: 'programada' | 'terminada'; null si se puede vender.
// Los de otras categorías nunca se ocultan (con la oferta vencida van a precio normal).
function promoFueraDeFecha(prod) {
  if (!esCategoriaPromo(prod)) return null;
  const estado = PM.estadoPromo(prod);
  return estado === 'vigente' ? null : estado;
}

function categoriaRequiereSoloPan(prod) {
  return CATEGORIAS_SOLO_PAN.has(obtenerCategoriaId(prod));
}

function obtenerVariacionesModal(prod) {
  if (!prod || !categoriaRequiereSoloPan(prod)) {
    return prod && prod.variaciones ? prod.variaciones : null;
  }

  const opcionesPan = Array.isArray(prod.variaciones && prod.variaciones.opciones)
    ? prod.variaciones.opciones.filter(opt => /pan|franc|arabe|árabe/i.test(`${opt.id || ''} ${opt.nombre || ''}`))
    : [];

  return {
    titulo: 'Elegí el tipo de pan',
    obligatorio: true,
    opciones: opcionesPan.length >= 2
      ? opcionesPan
      : OPCIONES_PAN_PREDETERMINADAS.map(opt => ({
        ...opt,
        id: PM.generarIdOpcion(prod.id, opt.id)
      }))
  };
}

function productoPermitePersonalizacion(prod) {
  if (!prod || esCategoriaPizza(prod) || esCategoriaPromo(prod)) return false;
  if (categoriaRequiereSoloPan(prod)) return true;

  const tieneVariaciones = !!(prod.variaciones && Array.isArray(prod.variaciones.opciones) && prod.variaciones.opciones.length > 0);
  const tieneAdicionales = !!(prod.adicionales && Array.isArray(prod.adicionales) && prod.adicionales.length > 0);
  return tieneVariaciones || tieneAdicionales;
}

function obtenerEspecificacionesLinea(linea) {
  const partes = [];
  if (linea.variacion && linea.variacion.nombre) partes.push(linea.variacion.nombre);
  if (Array.isArray(linea.adicionalesLista) && linea.adicionalesLista.length > 0) {
    linea.adicionalesLista.forEach((adicional) => partes.push(adicional.nombre));
  } else if (Array.isArray(linea.detallesExtras) && linea.detallesExtras.length > 0) {
    linea.detallesExtras.forEach((detalle) => partes.push(detalle));
  }
  return partes;
}

/* ===== Tracking ===== */

function trackearClic(tipoBoton, sucursal) {
  if (typeof gtag === 'function' && sucursal) {
    gtag('event', 'click_boton_pedido', {
      tipo_boton: tipoBoton,
      sucursal_id: sucursal.id,
      sucursal_nombre: sucursal.nombre,
      ubicacion: 'portada' // los botones de las tarjetas viven en la portada
    });
  }
}

// Sucursal de la portada en modo una sola sucursal (null con 2 o más o si todavía no cargó).
function sucursalPortada() {
  return portadaDirectaId ? (SUCURSALES[portadaDirectaId] || null) : null;
}

// Toques de la portada que no son un botón de tarjeta ("Pedí acá", fidelidad, Encargos).
// Sale aunque todavía no haya sucursal cargada o falle lo que viene después.
function trackearClicPortada(tipoBoton, sucursal) {
  if (typeof gtag !== 'function') return;
  const datos = { tipo_boton: tipoBoton, ubicacion: 'portada' };
  if (sucursal) {
    datos.sucursal_id = sucursal.id;
    datos.sucursal_nombre = sucursal.nombre;
  }
  gtag('event', 'click_boton_pedido', datos);
}

function trackearClicCarta(tipoBoton, sucursalId, sucursalNombre, extra = {}) {
  if (typeof gtag === 'function') {
    gtag('event', 'click_boton_pedido', {
      tipo_boton: tipoBoton,
      sucursal_id: sucursalId,
      sucursal_nombre: sucursalNombre,
      ...extra
    });
  }
}

// Clic en el ícono de Instagram (navbar o header de la carta)
document.addEventListener('click', (e) => {
  const link = e.target.closest && e.target.closest('a[data-instagram]');
  if (link && typeof gtag === 'function') {
    gtag('event', 'click_instagram', { ubicacion: link.dataset.instagram });
  }
});

/* ===== Embudo de compra (GA4) =====
 * Todo pasa por pmTrack (js/core/analitica.js). Nunca va nombre, teléfono,
 * dirección ni notas: solo datos del pedido (producto, precio, sucursal, modalidad). */
let pmModalidadElegida = null;       // 'delivery' | 'retiro' | 'mesa' (null si todavía no se sabe)
let pmCarritoAbandonoEnviado = false; // cart_abandon una vez por carrito
let pmPedidoConfirmado = false;      // pedido ya enviado: no es abandono

function pmModalidadActiva() {
  if (cartaModalidadSeleccionada === 'mesa') return 'mesa';
  const activo = document.querySelector('[data-tipo-entrega].activa');
  if (!activo) return null;
  return activo.dataset.tipoEntrega === 'delivery' ? 'delivery' : 'retiro';
}

// Sucursal y modalidad se agregan solos a cada evento (pmTrack los toma de acá)
window.pmContextoAnalitica = function () {
  return {
    sucursal_id: cartaActualSucursalId || undefined,
    modalidad: cartaModalidadSeleccionada === 'mesa' ? 'mesa' : (pmModalidadElegida || undefined)
  };
};

function pmItemGA(linea, cantidad) {
  const item = {
    item_id: String(linea.productoBaseId),
    item_name: String(linea.nombre || ''),
    price: Number(linea.precio) || 0,
    quantity: Number(cantidad !== undefined ? cantidad : linea.cantidad) || 1
  };
  if (linea.categoriaId) item.item_category = String(linea.categoriaId);
  if (linea.variacion && linea.variacion.nombre) item.item_variant = String(linea.variacion.nombre);
  return item;
}

function pmItemsCarritoGA() {
  return CARRITO.map((linea) => pmItemGA(linea));
}

function pmSubtotalCarritoGA() {
  return CARRITO.reduce((acc, i) => acc + (Number(i.precio) || 0) * (Number(i.cantidad) || 0), 0);
}

function pmTrackAgregar(linea, cantidad) {
  pmCarritoAbandonoEnviado = false;
  pmPedidoConfirmado = false;
  const item = pmItemGA(linea, cantidad);
  pmTrack('add_to_cart', { currency: 'ARS', value: item.price * item.quantity, items: [item] });
}

function pmTrackQuitar(linea, cantidad) {
  const item = pmItemGA(linea, cantidad);
  pmTrack('remove_from_cart', { currency: 'ARS', value: item.price * item.quantity, items: [item] });
}

// El código de cupón es lo único "escrito por el cliente" que va a GA: se filtra el formato
function pmCodigoCupon(codigo) {
  const c = String(codigo || '').trim().toUpperCase();
  return /^[A-Z0-9_-]{1,30}$/.test(c) ? c : 'INVALIDO';
}

function pmMotivoCupon(mensaje) {
  const m = String(mensaje || '').normalize('NFD').replace(new RegExp('[\\u0300-\\u036f]', 'g'), '').toLowerCase();
  if (m.includes('vencido')) return 'vencido';
  if (m.includes('ya usaste')) return 'ya_usado';
  if (m.includes('minimo')) return 'minimo_no_alcanzado';
  if (m.includes('primera compra')) return 'primera_compra';
  if (m.includes('usos disponibles')) return 'sin_usos';
  if (m.includes('descuento mayor')) return 'descuento_mayor';
  if (m.includes('vigente')) return 'fuera_de_vigencia';
  if (m.includes('no se puede usar con')) return 'no_combinable';
  if (m.includes('no es valido')) return 'no_valido';
  return 'otro';
}

// "Ya usaste" avisa además que el pedido sale sin descuento (el cartel se muestra igual).
function mensajeCuponRechazado(mensaje) {
  return pmMotivoCupon(mensaje) === 'ya_usado' ? `${mensaje} Tu pedido se envía sin el descuento.` : mensaje;
}

function pmMotivoRechazoServidor(error) {
  const mensaje = String((error && error.message) || '');
  if (/fuera de la zona/i.test(mensaje)) return 'fuera_de_zona';
  if (/varios pedidos seguidos|muchos pedidos/i.test(mensaje)) return 'limite_pedidos';
  return 'rechazo_servidor';
}

function pmTrackErrorCheckout(motivo, extra) {
  pmTrack('checkout_error', { motivo, ...(extra || {}) });
}

// Aviso "estamos cerrados": una vez por sucursal y lugar (carta / checkout) por visita
function pmTrackAvisoCerrado(donde) {
  try {
    const id = cartaActualSucursalId;
    if (!id || esCartaSoloLectura() || obtenerEstadoSucursal(id).abierto) return;
    pmTrackUnaVez(`aviso_cerrado|${id}|${donde}`, 'ver_aviso_cerrado', { ubicacion: donde });
  } catch (e) {}
}

// begin_checkout: primera vez que el cliente toca un campo de sus datos (una vez por visita)
document.addEventListener('focusin', (e) => {
  const id = e.target && e.target.id;
  if (id !== 'cliente-nombre' && id !== 'cliente-telefono' && id !== 'cliente-direccion-input') return;
  if (!CARRITO.length) return;
  pmTrackUnaVez('begin_checkout', 'begin_checkout', {
    currency: 'ARS',
    value: pmSubtotalCarritoGA(),
    items: pmItemsCarritoGA()
  });
});

// Abandono: la pestaña se oculta con productos en el carrito (una vez por carrito)
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'hidden') return;
  if (pmCarritoAbandonoEnviado || pmPedidoConfirmado || pedidoEnviando || !CARRITO.length) return;
  pmCarritoAbandonoEnviado = true;
  const panel = document.getElementById('checkout-panel');
  pmTrack('cart_abandon', {
    currency: 'ARS',
    cantidad_productos: CARRITO.reduce((acc, i) => acc + (Number(i.cantidad) || 0), 0),
    value: pmSubtotalCarritoGA(),
    etapa: panel && !panel.hidden ? 'checkout' : 'carta',
    transport_type: 'beacon'
  });
});

// Otros enlaces a WhatsApp (aviso de error, Encargos…). Los de las tarjetas y el de la carta ya mandan
// click_boton_pedido (whatsapp / whatsapp_carta): no se cuentan dos veces.
document.addEventListener('click', (e) => {
  const link = e.target.closest && e.target.closest('a[href*="wa.me"]');
  if (!link || link.closest('#carta-whatsapp, .btn-whatsapp')) return;
  pmTrack('click_whatsapp', { ubicacion: 'otro' });
});

document.addEventListener('click', (e) => {
  if (e.target.closest && e.target.closest('#btn-calificanos')) pmTrack('click_calificanos');
});

function atributoTracking(tipoBoton, sucursal) {
  const tipo = PM.escaparHtml(JSON.stringify(String(tipoBoton)));
  const id = PM.escaparHtml(JSON.stringify(String(sucursal.id)));
  return `onclick="trackearClic(${tipo}, SUCURSALES[${id}])"`;
}

/* ===== Generación de botones ===== */

function crearBoton({ href, clase = '', icono, texto, tracking }) {
  const hrefSeguro = PM.urlExternaSegura(href, '#');
  return `
    <a href="${PM.escaparHtml(hrefSeguro)}" target="_blank" rel="noopener noreferrer" class="btn-pedido ${clase}" ${tracking}>
      ${icono}
      <span>${PM.escaparHtml(texto)}</span>
    </a>`;
}

// compacto: rótulos cortos para la fila de canales del modo directo.
function crearBotonesPedido(botones, sucursal, compacto = false) {
  const piezas = [];
  botones = botones || {};
  const rotulo = (largo, corto) => (compacto ? corto : largo);

  const whatsapp = String(botones.whatsapp || '').replace(/\D/g, '');
  if (whatsapp) {
    piezas.push(crearBoton({
      href: `https://wa.me/${whatsapp}?text=Hola!%20Quiero%20hacer%20un%20pedido`,
      clase: 'btn-whatsapp',
      icono: ICONOS.whatsapp,
      texto: rotulo('Pedir por WhatsApp', 'WhatsApp'),
      tracking: atributoTracking('whatsapp', sucursal)
    }));
  }

  const telefono = String(botones.telefono || '').replace(/[^\d+]/g, '');
  if (telefono) {
    piezas.push(`
      <a href="tel:${PM.escaparHtml(telefono)}" class="btn-pedido" ${atributoTracking('telefono', sucursal)}>
        ${ICONOS.telefono}
        <span>${rotulo('Llamar por teléfono', 'Llamar')}</span>
      </a>`);
  }

  if (botones.pedidosya) {
    piezas.push(crearBoton({
      href: botones.pedidosya,
      icono: ICONOS.pedidosya,
      texto: rotulo('Pedir por PedidosYa', 'PedidosYa'),
      tracking: atributoTracking('pedidosya', sucursal)
    }));
  }

  // Último: es la fila propia de cada tarjeta (las anteriores coinciden entre sucursales).
  if (botones.pedix) {
    piezas.push(crearBoton({
      href: botones.pedix,
      icono: ICONOS.pedix,
      texto: rotulo('Pedir por Pedix', 'Pedix'),
      tracking: atributoTracking('pedix', sucursal)
    }));
  }

  return piezas.join('');
}

/* ===== Variables Globales ===== */
let SUCURSALES = {};
let CARTAS_UNIFICADAS = { categorias: [], productos: [] };
let CARTA_CACHE_LOADED = false;
let cartaCargaPromise = null;
let cartaDesdeRespaldoLocal = false;
let refrescoCartaTimer = null;
let CARRITO = [];
let pedidoEnviando = false;
let checkoutIdempotencyKey = null;
let cuponAplicado = null; // { codigo, descuento, mensaje } o null
let cuponValidandoEnCurso = false;
let cuponRevalidarTimer = null;

// Fidelidad (3D-2). Se declaran acá arriba para evitar problemas de orden de carga.
let fidelidadConfig = null;            // config válida y activa, o null
let fidelidadConfigPromesa = null;
let fidelidadEtapaVisible = false;     // la tarjeta solo se ve en categorías/productos
let fidelidadConsultaToken = 0;
let premioElegido = null;              // premio seleccionado en el checkout, o null
let premiosCheckout = [];
let premiosCheckoutTimer = null;
let premiosCheckoutToken = 0;

function crearConfiguracionAppPorDefecto() {
  return {
    negocio: { nombre: 'Piedra Mora', ciudad: 'San Fernando del Valle de Catamarca' },
    pagos: {
      efectivo: { etiqueta: 'Efectivo', emoji: '💵', descuentoPorcentaje: 0 },
      transferencia: { etiqueta: 'Transferencia', emoji: '💳', descuentoPorcentaje: 0 }
    }
  };
}

let CONFIG_APP = crearConfiguracionAppPorDefecto();
let configAppPromise = null;
let descuentosPagoNube = null;
let descuentosPagoNubePromise = null;

function normalizarDescuentoPago(valor) {
  return Math.max(0, Math.min(100, Number(valor) || 0));
}

function normalizarDescuentosPagoConfig(valor) {
  let datos = valor;
  if (typeof datos === 'string') {
    try { datos = JSON.parse(datos); } catch (error) { return null; }
  }
  if (!datos || typeof datos !== 'object' || Array.isArray(datos)) return null;

  const resultado = {};
  let encontrado = false;
  Object.keys(CONFIG_APP.pagos || {}).forEach((tipo) => {
    if (datos[tipo] === undefined || datos[tipo] === null) return;
    resultado[tipo] = normalizarDescuentoPago(datos[tipo]);
    encontrado = true;
  });
  return encontrado ? resultado : null;
}

function aplicarDescuentosPagoConfig(descuentos) {
  if (!descuentos) return false;
  Object.keys(descuentos).forEach((tipo) => {
    if (!CONFIG_APP.pagos[tipo]) return;
    CONFIG_APP.pagos[tipo].descuentoPorcentaje = normalizarDescuentoPago(descuentos[tipo]);
  });
  return true;
}

function cargarDescuentosPagoNube() {
  if (descuentosPagoNube) return Promise.resolve(descuentosPagoNube);
  if (descuentosPagoNubePromise) return descuentosPagoNubePromise;

  descuentosPagoNubePromise = (async () => {
    try {
      await cargarConfigNube();
      const clienteNube = obtenerClienteNube();
      if (!clienteNube) return null;
      const { data, error } = await conTiempoLimite(
        clienteNube
          .from('config_negocio')
          .select('valor')
          .eq('clave', 'descuentos_pago')
          .maybeSingle(),
        6000
      );
      if (error || !data) return null;
      return normalizarDescuentosPagoConfig(data.valor);
    } catch (error) {
      console.warn('No se pudieron leer los descuentos de pago desde config_negocio.', error);
      return null;
    }
  })();

  return descuentosPagoNubePromise.then(
    (descuentos) => {
      descuentosPagoNubePromise = null;
      if (descuentos) descuentosPagoNube = descuentos;
      return descuentos;
    },
    () => {
      descuentosPagoNubePromise = null;
      return null;
    }
  );
}

function normalizarConfiguracionApp(datos) {
  const base = crearConfiguracionAppPorDefecto();
  if (datos && datos.negocio) {
    if (typeof datos.negocio.nombre === 'string' && datos.negocio.nombre.trim()) {
      base.negocio.nombre = datos.negocio.nombre.trim();
    }
    if (typeof datos.negocio.ciudad === 'string' && datos.negocio.ciudad.trim()) {
      base.negocio.ciudad = datos.negocio.ciudad.trim();
    }
  }
  if (datos && datos.pagos && typeof datos.pagos === 'object') {
    Object.keys(base.pagos).forEach((tipo) => {
      const pago = datos.pagos[tipo];
      if (!pago || typeof pago !== 'object') return;
      if (typeof pago.etiqueta === 'string' && pago.etiqueta.trim()) base.pagos[tipo].etiqueta = pago.etiqueta.trim();
      if (typeof pago.emoji === 'string') base.pagos[tipo].emoji = pago.emoji.trim();
      if (pago.descuentoPorcentaje !== undefined) {
        base.pagos[tipo].descuentoPorcentaje = normalizarDescuentoPago(pago.descuentoPorcentaje);
      }
    });
  }
  return base;
}

function aplicarConfiguracionMarca() {
  const nombre = CONFIG_APP.negocio.nombre || 'Piedra Mora';
  const ciudad = CONFIG_APP.negocio.ciudad || '';
  document.querySelectorAll('[data-marca]').forEach((elemento) => {
    elemento.textContent = elemento.hasAttribute('data-marca-mayusculas') ? nombre.toUpperCase() : nombre;
  });
  document.querySelectorAll('[data-marca-alt]').forEach((imagen) => {
    const prefijo = imagen.getAttribute('data-marca-alt');
    imagen.alt = [prefijo, nombre].filter(Boolean).join(' ');
  });
  document.querySelectorAll('meta[data-marca-meta]').forEach((meta) => {
    const prefijo = meta.getAttribute('data-marca-meta');
    meta.setAttribute('content', [prefijo, nombre].filter(Boolean).join(' '));
  });
  const footer = document.querySelector('[data-marca-footer]');
  if (footer) footer.textContent = `© ${new Date().getFullYear()} ${nombre}${ciudad ? ` - ${ciudad}` : ''}`;
}

async function cargarConfiguracionApp() {
  if (configAppPromise) return configAppPromise;
  configAppPromise = (async () => {
    try {
      const respuesta = await fetch('data/config.json', { cache: 'no-store' });
      if (!respuesta.ok) throw new Error('No se pudo cargar data/config.json');
      CONFIG_APP = normalizarConfiguracionApp(await respuesta.json());
    } catch (error) {
      console.warn('No se pudo cargar data/config.json; se usa la configuración por defecto.', error);
    }
    try {
      const descuentosNube = await cargarDescuentosPagoNube();
      if (descuentosNube) aplicarDescuentosPagoConfig(descuentosNube);
    } catch (error) {}
    try { actualizarEtiquetasPago(); } catch (e) {}
    try { aplicarConfiguracionMarca(); } catch (e) {}
    try {
      const checkoutPanel = document.getElementById('checkout-panel');
      if (checkoutPanel && !checkoutPanel.hidden) {
        const subtotal = CARRITO.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
        actualizarResumenPago(subtotal);
      }
    } catch (e) {}
    return CONFIG_APP;
  })();
  return configAppPromise;
}

function obtenerConfigPago(tipo) {
  return (CONFIG_APP.pagos && CONFIG_APP.pagos[tipo]) || CONFIG_APP.pagos.efectivo;
}

function obtenerPorcentajeDescuentoPago(tipo) {
  return normalizarDescuentoPago(obtenerConfigPago(tipo).descuentoPorcentaje);
}

let NUBE_CONFIG = null;
let configNubePromise = null;
let nubeCliente = null;
let nubeSuscripcion = null;
let NUBE_CONECTADA = false;

let productoEnPersonalizacion = null;
let cantidadPersonalizacion = 1;
let opcionesSeleccionadas = {
  variaciones: null,
  adicionales: []
};

let direccionSeleccionadaObjeto = null;
let envioCotizado = null;
let envioCotizacionToken = 0;
let envioCotizando = false;
let miniMapaLeaflet = null;
let miniMapaMarker = null;
let fullMapaLeaflet = null;
let fullMapaMarker = null;
let mapaModoManual = false;
let fullMapaInicializando = false;
let pedixBusquedaToken = 0;
const pedixCacheBusquedas = new Map();

function formatearPrecioAR(valor) {
  try {
    return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(Number(valor) || 0);
  } catch (e) {
    return `$${valor}`;
  }
}

function normalizarTextoMensaje(texto, unaLinea = false) {
  let limpio = String(texto == null ? '' : texto)
    .normalize('NFC')
    .replace(/\uFFFD/g, '')
    .replace(/\r\n?/g, '\n');
  if (unaLinea) limpio = limpio.replace(/\s+/g, ' ');
  return limpio.trim();
}

// Teléfono argentino a 10 dígitos (área + número). Misma regla que el servidor (023). null si no es válido.
// Ejemplo al azar que no puede ser de nadie: después del 383 va un 0 (ningún número local empieza así).
// Se arma al cargar la página y no cambia en la sesión.
const EJEMPLO_TELEFONO_AR = `3830${String(Math.floor(Math.random() * 1e6)).padStart(6, '0')}`;
const MSG_TELEFONO_AR = `Revisá tu teléfono: código de área y número, sin 0 ni 15 (ej. ${EJEMPLO_TELEFONO_AR}).`;

// Ayuda fija y placeholders de los campos de teléfono con el mismo ejemplo.
function aplicarEjemploTelefono() {
  const ayuda = document.getElementById('cliente-telefono-ayuda');
  if (ayuda) ayuda.textContent = `Código de área y número, sin 0 ni 15 (ej. ${EJEMPLO_TELEFONO_AR}).`;
  const visible = `${EJEMPLO_TELEFONO_AR.slice(0, 3)} ${EJEMPLO_TELEFONO_AR.slice(3, 6)} ${EJEMPLO_TELEFONO_AR.slice(6)}`;
  ['cliente-telefono', 'fidelidad-telefono'].forEach(id => {
    const input = document.getElementById(id);
    if (input) input.placeholder = `Ej: ${visible}`;
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', aplicarEjemploTelefono);
else aplicarEjemploTelefono();
function normalizarTelefonoAR(valor) {
  return PM.normalizarTelefonoAR(valor);
}

function normalizarTelefono(valor) {
  return String(valor == null ? '' : valor)
    .normalize('NFC')
    .replace(/[^\d\s()+-]/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function obtenerPagoSeleccionado() {
  const boton = document.querySelector('[data-tipo-pago].activa');
  const pagos = CONFIG_APP.pagos || {};
  const tipo = boton && pagos[boton.dataset.tipoPago]
    ? boton.dataset.tipoPago
    : (pagos.efectivo ? 'efectivo' : Object.keys(pagos)[0]);
  const pago = obtenerConfigPago(tipo);
  return {
    tipo,
    nombre: pago.etiqueta || tipo,
    porcentaje: normalizarDescuentoPago(pago.descuentoPorcentaje)
  };
}

function calcularTotalesPedido(subtotal, pago = obtenerPagoSeleccionado()) {
  const base = Math.max(0, Math.round(Number(subtotal) || 0));
  const descuento = Math.round(base * pago.porcentaje / 100);
  return {
    subtotal: base,
    descuento,
    total: Math.max(0, base - descuento),
    pago
  };
}

function esRutaImagenSegura(valor) {
  return PM.esRutaImagenSegura(valor);
}

function obtenerRutaImagenProducto(prod) {
  const ruta = prod && typeof prod.foto === 'string' ? prod.foto.trim() : '';
  return esRutaImagenSegura(ruta) ? ruta : 'assets/logo.webp';
}

function normalizarDatosCarta(datos) {
  const fuente = (datos && datos.carta) ? datos.carta : (datos || {});
  const mapaCategorias = {
    promos: 'promo',
    hamburguesas: 'burger',
    pizzas: 'pizza',
    lomitos: 'lomo',
    milanesas: 'milanesa',
    barrolucos: 'barroluco',
    bebidas: 'bebida'
  };

  const mapa = new Map();
  const usados = new Set();
  const categorias = [];

  (Array.isArray(fuente.categorias) ? fuente.categorias : []).forEach(cat => {
    if (!cat || !cat.id) return;
    const idAnterior = String(cat.id);
    const idNuevo = mapaCategorias[idAnterior] || idAnterior;
    mapa.set(idAnterior, idNuevo);
    if (usados.has(idNuevo)) return;
    usados.add(idNuevo);
    cat.id = idNuevo;
    categorias.push(cat);
  });

  const productos = (Array.isArray(fuente.productos) ? fuente.productos : []).map(producto => {
    if (!producto) return producto;
    const categoriaAnterior = String(producto.categoria || '');
    producto.categoria = mapa.get(categoriaAnterior)
      || mapaCategorias[categoriaAnterior]
      || categoriaAnterior;
    return producto;
  });

  return { categorias, productos };
}

function cargarConfigNube() {
  if (NUBE_CONFIG) return Promise.resolve(NUBE_CONFIG);
  if (configNubePromise) return configNubePromise;

  configNubePromise = fetch('data/nube.json', { cache: 'no-store' })
    .then(resp => {
      if (!resp.ok) return null;
      return resp.json();
    })
    .then(cfg => {
      NUBE_CONFIG = (cfg && cfg.supabaseUrl && cfg.supabaseAnonKey) ? cfg : null;
      return NUBE_CONFIG;
    })
    .catch(() => {
      NUBE_CONFIG = null;
      return null;
    });

  return configNubePromise;
}

function obtenerClienteNube() {
  if (nubeCliente) return nubeCliente;
  if (!NUBE_CONFIG) return null;

  const api = window.supabase;
  if (!api || typeof api.createClient !== 'function') return null;

  nubeCliente = api.createClient(NUBE_CONFIG.supabaseUrl, NUBE_CONFIG.supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false
    }
  });

  return nubeCliente;
}

async function cargarCartaDesdeNube() {
  await cargarConfigNube();
  const cliente = obtenerClienteNube();
  if (!cliente || !NUBE_CONFIG) return null;

  const tabla = NUBE_CONFIG.tabla || 'carta';
  const filaId = NUBE_CONFIG.filaId !== undefined ? NUBE_CONFIG.filaId : 1;

  const { data, error } = await cliente
    .from(tabla)
    .select('contenido')
    .eq('id', filaId)
    .maybeSingle();

  if (error) {
    console.warn('No se pudo leer la carta desde Supabase:', error.message);
    return null;
  }

  if (!data || !data.contenido) return null;
  return data.contenido;
}

async function obtenerCartaPorSucursal(sucursalId) {
  if (!sucursalId) return null;

  try {
    await cargarConfigNube();
    const cliente = obtenerClienteNube();
    if (!cliente) throw new Error('Supabase no está configurado');

    const { data, error } = await conTiempoLimite(
      cliente.rpc('carta_por_sucursal', { p_sucursal_id: sucursalId }),
      8000
    );
    if (error) throw error;
    if (!data) throw new Error('La carta por sucursal llegó vacía');

    return { datos: normalizarDatosCarta(data), desdeNube: true };
  } catch (error) {
    console.warn('No se pudo cargar la carta por sucursal desde Supabase:', error.message || error);
  }

  try {
    const resp = await fetch('data/cartas.json', { cache: 'no-store' });
    if (!resp.ok) throw new Error('No se pudo cargar cartas.json');
    const datos = await resp.json();
    return { datos: normalizarDatosCarta(datos), desdeNube: false };
  } catch (error) {
    console.warn('No se pudo cargar la carta de respaldo:', error.message || error);
    return null;
  }
}

async function cargarCartaPorSucursal(sucursalId) {
  const resultado = await obtenerCartaPorSucursal(sucursalId);
  if (!resultado) return null;

  CARTAS_UNIFICADAS = resultado.datos;
  CARTA_CACHE_LOADED = true;
  cartaDesdeRespaldoLocal = !resultado.desdeNube;
  return resultado;
}

async function refrescarCartaActual() {
  const sucursalId = cartaActualSucursalId;
  if (!sucursalId) return;
  if (!cartaAbierta && CARRITO.length === 0) return;

  const resultado = await obtenerCartaPorSucursal(sucursalId);
  if (!resultado || cartaActualSucursalId !== sucursalId) return;
  if (!resultado.desdeNube && !cartaDesdeRespaldoLocal) return;

  cartaDesdeRespaldoLocal = !resultado.desdeNube;
  aplicarCartaRemota(resultado.datos);
}

// Consulta al abrir un producto: si se agotó mientras tanto, se avisa en el momento.
async function verificarAgotadoAlAbrir(productoId) {
  try { await refrescarCartaActual(); } catch (error) { return; }
  const prod = CARTAS_UNIFICADAS.productos.find(p => p.id === productoId);
  if (!prod || !PM.productoEstaAgotado(prod)) return;
  if (productoEnPersonalizacion && productoEnPersonalizacion.id === productoId) cerrarModalPersonalizacion();
  mostrarAvisoPM(`"${prod.nombre}": ${PM.textoAgotado(prod).toLowerCase()}.`);
}

function programarRefrescoCarta() {
  if (refrescoCartaTimer) return;
  refrescoCartaTimer = setInterval(() => {
    if (document.visibilityState === 'hidden') return;
    refrescarCartaActual();
  }, 60000);

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') refrescarCartaActual();
  });
}

function iniciarSuscripcionNube() {
  if (nubeSuscripcion || !NUBE_CONECTADA || !NUBE_CONFIG) return;
  const cliente = obtenerClienteNube();
  if (!cliente) return;

  const tabla = NUBE_CONFIG.tabla || 'carta';
  const filaId = NUBE_CONFIG.filaId !== undefined ? NUBE_CONFIG.filaId : 1;

  nubeSuscripcion = cliente
    .channel(`piedra-mora-carta-${tabla}`)
    .on('postgres_changes', {
      event: '*',
      schema: 'public',
      table: tabla,
      filter: `id=eq.${filaId}`
    }, (payload) => {
      if (payload && payload.new && payload.new.contenido) {
        if (cartaActualSucursalId && (cartaAbierta || CARRITO.length > 0)) {
          refrescarCartaActual();
        } else {
          aplicarCartaRemota(payload.new.contenido);
        }
      }
    })
    .subscribe((estado) => {
      if (estado === 'CHANNEL_ERROR' || estado === 'TIMED_OUT') {
        console.warn('Realtime de la carta no disponible:', estado);
      }
    });
}

// Huella de lo que se ve: datos + lo que cambia solo con el reloj (oferta vigente, agotado del día).
let firmaCartaPintada = '';

function firmaCarta(datos) {
  return JSON.stringify([
    cartaActualSucursalId,
    cartaModalidadSeleccionada,
    datos,
    ((datos && datos.productos) || []).map(p => [PM.ofertaVigente(p), PM.productoEstaAgotado(p)])
  ]);
}

function aplicarCartaRemota(datos) {
  const nuevosDatos = normalizarDatosCarta(datos);

  // Sin cambios respecto de lo pintado: no se redibuja (el cupón se sigue revalidando).
  if (cartaActualSucursalId && firmaCarta(nuevosDatos) === firmaCartaPintada) {
    const panel = document.getElementById('checkout-panel');
    if (panel && !panel.hidden) programarRevalidarCupon();
    return;
  }

  const categoriaActivaId = (cartaActualData && categoriaActivaIndex >= 0 && cartaActualData.categorias[categoriaActivaIndex])
    ? cartaActualData.categorias[categoriaActivaIndex].id
    : null;

  CARTAS_UNIFICADAS = nuevosDatos;
  CARTA_CACHE_LOADED = true;

  if (!cartaActualSucursalId) return;
  if (cartaRequiereModalidad && !cartaModalidadSeleccionada) return;

  const categorias = obtenerCategoriasYSusProductosPorSucursal(cartaActualSucursalId);
  cartaActualData = { categorias };

  categoriaActivaIndex = categoriaActivaId
    ? categorias.findIndex(cat => cat.id === categoriaActivaId)
    : -1;

  renderCategoriasVertical();
  renderCategoriasHoriz();

  if (categoriaActivaIndex >= 0) {
    renderProductosCategoria(categorias[categoriaActivaIndex]);
  } else {
    if (cartaProductosLista) cartaProductosLista.innerHTML = '';
    if (cartaTituloCategoriaActiva) cartaTituloCategoriaActiva.textContent = '';
    if (cartaEtapaProductos && cartaEtapaProductos.classList.contains('carta-etapa-activa')) {
      mostrarEtapaCategorias();
    }
  }

  recalcularPreciosCarrito();
  actualizarBotonFlotanteWhatsapp();

  const checkoutPanel = document.getElementById('checkout-panel');
  if (checkoutPanel && !checkoutPanel.hidden) {
    renderizarListaCheckout();
  }
}

function cargarCartasEnSegundoPlano() {
  if (CARTA_CACHE_LOADED) return Promise.resolve(CARTAS_UNIFICADAS);
  if (cartaCargaPromise) return cartaCargaPromise;

  cartaCargaPromise = (async () => {
    let datos = null;

    try {
      datos = await cargarCartaDesdeNube();
    } catch (error) {
      console.warn('Conexión con la nube no disponible, se usa la carta local:', error);
    }

    if (!datos) {
      const resp = await fetch('data/cartas.json');
      if (!resp.ok) throw new Error('No se pudo cargar cartas.json');
      datos = await resp.json();
    }

    const cartasNormalizadas = normalizarDatosCarta(datos);
    if (!cartaActualSucursalId) CARTAS_UNIFICADAS = cartasNormalizadas;
    CARTA_CACHE_LOADED = true;

    if (NUBE_CONFIG && obtenerClienteNube()) {
      NUBE_CONECTADA = true;
      iniciarSuscripcionNube();
    }

    return CARTAS_UNIFICADAS;
  })()
    .catch(error => {
      console.error(error);
      CARTAS_UNIFICADAS = { categorias: [], productos: [] };
      CARTA_CACHE_LOADED = true;
      return CARTAS_UNIFICADAS;
    });

  return cartaCargaPromise;
}

function precargarCartas() {
  cargarCartasEnSegundoPlano();
}

/* ===== Sucursal operativa ===== */
// Una sucursal cerrada declara "atiendeDesde" en sucursales.json: conserva su tarjeta,
// pero carta, estado y pedidos son los de la sucursal que la atiende.
function sucursalOperativaId(id) {
  const destino = SUCURSALES[id] && SUCURSALES[id].atiendeDesde;
  return destino && SUCURSALES[destino] ? destino : id;
}

/* ===== Tarjetas de Sucursal ===== */

function crearTarjetaSucursal(sucursal) {
  // Cerrada (atiendeDesde): sin ubicación propia (no compite por cercanía) ni botón de Maps.
  const operativa = SUCURSALES[sucursalOperativaId(sucursal.id)] || sucursal;
  const esAlias = operativa !== sucursal;
  const lat = esAlias ? NaN : Number(sucursal.lat);
  const lng = esAlias ? NaN : Number(sucursal.lng);
  const mapsFallback = Number.isFinite(lat) && Number.isFinite(lng)
    ? `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
    : 'https://www.google.com/maps';
  const urlMaps = PM.urlExternaSegura(sucursal.maps_url, mapsFallback);
  const foto = PM.urlImagenSegura(sucursal.foto, 'assets/logo.webp');
  const id = PM.escaparHtml(sucursal.id);
  const nombre = PM.escaparHtml(sucursal.nombre);
  const direccion = PM.escaparHtml(operativa.direccion);
  const horarioTexto = PM.escaparHtml(operativa.horarioTexto);
  // Modo directo: el pedido arranca en "Pedí acá", el contacto está en la primera pantalla y la
  // fidelidad tiene su celda en la fila de arriba; acá queda foto, estado, dirección, horario y "Cómo llegar".
  const directa = sucursal.id === portadaDirectaId;
  const acciones = directa ? `<div class="botones-pedido portada-canales">${crearBotonesPedido(sucursal.botones, sucursal, true)}</div>` : `<div class="botones-pedido">
          <button type="button" class="btn-pedido btn-ver-carta" data-accion="ver-carta" data-sucursal-id="${id}">Ver carta</button>
          ${crearBotonesPedido(sucursal.botones, sucursal)}
          ${esAlias ? '' : `<a href="${PM.escaparHtml(urlMaps)}" target="_blank" rel="noopener noreferrer" class="btn-pedido btn-maps" ${atributoTracking('maps', sucursal)}>
            ${ICONOS.maps}
            <span>Abrir en Google Maps</span>
          </a>`}
        </div>`;

  return `
    <div class="sucursal-card reveal" data-sucursal="${id}" data-lat="${Number.isFinite(lat) ? lat : ''}" data-lng="${Number.isFinite(lng) ? lng : ''}">
      <div class="sucursal-foto-wrap">
        <img src="${PM.escaparHtml(foto)}" alt="Sucursal ${nombre}" class="sucursal-foto" width="400" height="320" ${directa ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
        <div class="sucursal-foto-degradado"></div>
        ${directa ? `<button type="button" class="sucursal-foto-pedir" data-tarjeta-local aria-label="Pedí acá: abrir la carta de ${direccion}">
          <span class="sucursal-foto-pedir-pildora" aria-hidden="true">Pedí acá &rsaquo;</span>
        </button>` : ''}
        <div class="sucursal-etiquetas">
          <p class="sucursal-modalidad" data-modalidad-hoy role="status" hidden>
            <span class="sucursal-modalidad-icono" data-modalidad-icono aria-hidden="true"></span>
            <span data-modalidad-texto></span>
          </p>
          <span class="badge-cercana" hidden>
            ${ICONO_ESTRELLA}
            <span>MÁS CERCA<span class="badge-cercana-resto"> DE VOS</span></span>
          </span>
        </div>
        <div class="sucursal-foto-titulo">
          <h3>${nombre}</h3>
          <span class="estado-badge" data-estado aria-live="polite">
            ${ICONO_PUNTO}
            <span data-estado-texto>...</span>
          </span>
        </div>
      </div>

      <div class="sucursal-info">
        <p class="sucursal-direccion${esAlias ? ' sucursal-direccion--reservada' : ''}"${esAlias ? ' aria-hidden="true"' : ''}>
          ${ICONO_UBICACION}
          <span>${direccion}</span>
        </p>

        <p class="sucursal-horario">
          ${ICONO_RELOJ}
          ${horarioTexto}
        </p>

        ${directa && !esAlias ? `<a href="${PM.escaparHtml(urlMaps)}" target="_blank" rel="noopener noreferrer" class="sucursal-maps-btn" ${atributoTracking('maps', sucursal)}>${ICONOS.maps}<span>Cómo llegar</span></a>` : ''}

        <div class="sucursal-ubicacion">
          ${esAlias ? `<p class="sucursal-aviso">
            ${ICONO_UBICACION}
            <span>Ahora atendemos desde <span class="sucursal-aviso-direccion">${direccion}</span></span>
          </p>` : `<p class="sucursal-distancia" data-distancia hidden>
            ${ICONO_UBICACION}
            <span data-distancia-texto></span>
          </p>`}
        </div>

        ${directa ? '' : `<button type="button" class="sucursal-fidelidad" data-fidelidad-ir="sucursal" hidden>
          <img class="sucursal-fidelidad-foto" width="34" height="34" alt="" loading="lazy" decoding="async" hidden>
          <span class="sucursal-fidelidad-texto"></span>
          <span class="sucursal-fidelidad-flecha" aria-hidden="true">&rsaquo;</span>
        </button>`}

        ${acciones}
      </div>
    </div>`;
}

function normalizarValorURL(valor) {
  return String(valor == null ? '' : valor)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function resolverSucursalPorURL(valor) {
  const clave = normalizarValorURL(valor);
  if (!clave) return null;

  const sucursales = Object.values(SUCURSALES || {});
  for (const sucursal of sucursales) {
    if (!sucursal || !sucursal.id) continue;
    const candidatos = [
      sucursal.id,
      sucursal.nombre,
      sucursal.tituloCarta,
      ...(Array.isArray(sucursal.aliases) ? sucursal.aliases : []),
      ...String(sucursal.id).split('-')
    ]
      .map(normalizarValorURL)
      .filter(Boolean);

    const coincide = candidatos.some(candidato =>
      candidato === clave || candidato.startsWith(`${clave}-`) || clave.startsWith(`${candidato}-`)
    );
    if (coincide) return sucursal.id;
  }

  return null;
}

function normalizarModoURL(valor) {
  const modo = normalizarValorURL(valor);
  if (!modo) return null;
  if (['mesa', 'salon', 'mesa-salon', 'solo-carta', 'carta-mesa', 'table', 'dine-in'].includes(modo)) return 'mesa';
  if (['delivery', 'takeaway', 'retiro', 'delivery-takeaway', 'pedido', 'delivery-take-away'].includes(modo)) return 'delivery_takeaway';
  return null;
}

function leerAccesoDirectoURL() {
  const params = new URLSearchParams(window.location.search || '');
  const valorSucursal = params.get('sucursal') || params.get('local') || params.get('s') || params.get('branch') || '';
  const valorModo = params.get('modo') || params.get('mode') || params.get('tipo') || '';
  const mesaActiva = params.has('mesa') && !['0', 'false', 'no'].includes(normalizarValorURL(params.get('mesa')));
  const soloCarta = params.has('solo-carta') && !['0', 'false', 'no'].includes(normalizarValorURL(params.get('solo-carta')));

  modoCartaForzado = normalizarModoURL(valorModo) || (mesaActiva || soloCarta ? 'mesa' : null);

  return {
    sucursalId: resolverSucursalPorURL(valorSucursal),
    modo: modoCartaForzado
  };
}

function abrirDesdeURL() {
  const acceso = leerAccesoDirectoURL();
  if (!acceso.sucursalId) return false;

  cargarCartasEnSegundoPlano()
    .then(() => abrirCartaPorSucursal(acceso.sucursalId))
    .catch(error => console.warn('No se pudo abrir la carta desde la URL:', error));

  return true;
}

const ESPERAS_REINTENTO_MS = [1000, 3000];
const esperar = (ms) => new Promise((resolver) => setTimeout(resolver, ms));

// sucursales.json con tope de 6 s por intento; reintenta ante error de red, timeout o 5xx (un 4xx no).
async function leerSucursalesJson() {
  for (let intento = 0; ; intento++) {
    const control = new AbortController();
    const tope = setTimeout(() => control.abort(), 6000);
    let reintentable = true;
    try {
      const respuesta = await fetch('data/sucursales.json', { signal: control.signal });
      if (!respuesta.ok) {
        reintentable = respuesta.status >= 500;
        throw new Error(`No se pudo cargar sucursales.json (${respuesta.status})`);
      }
      return await respuesta.json();
    } catch (error) {
      if (error instanceof SyntaxError) reintentable = false;
      if (!reintentable || intento >= ESPERAS_REINTENTO_MS.length) throw error;
    } finally {
      clearTimeout(tope);
    }
    await esperar(ESPERAS_REINTENTO_MS[intento]);
  }
}

/* ===== Portada: modo directo (1 sucursal visible) o selector (2 o más) =====
   El HTML viene en modo directo, que es el de hoy; acá se ajusta según sucursales.json. */
let portadaDirectaId = null;   // id de la única sucursal visible, o null
let sucursalesPromesa = null;

function aplicarModoPortada(visibles) {
  const directo = visibles.length === 1;
  portadaDirectaId = directo ? visibles[0].id : null;
  portadaFilaActualizar();
  document.body.classList.toggle('portada-directa', directo);
  if (directo) return;
  // Con 2 o más sucursales el hero de siempre lleva su foto (en modo directo no se descarga en celular).
  const fondo = document.querySelector('img.hero-bg[data-src]');
  if (fondo) {
    fondo.alt = 'Fachada del local Piedra Mora';
    fondo.src = fondo.dataset.src;
    fondo.removeAttribute('data-src');
  }
  const poner = (id, texto) => {
    const el = document.getElementById(id);
    if (el) el.textContent = texto;
  };
  poner('hero-bajada', 'Elegí tu sucursal y hacé tu pedido en segundos.');
  poner('titulo-sucursales', '¿Desde dónde querés hacer tu pedido?');
  poner('menu-nota', 'Precios y variedad completa dentro de cada sucursal');
  const eyebrow = document.getElementById('sucursales-eyebrow');
  if (eyebrow) eyebrow.hidden = false;
  const boton = document.querySelector('[data-pedi-aca]');
  if (boton) boton.textContent = '↓ Elegir sucursal';
}

let pediAcaEnCurso = false;
async function pediAca() {
  if (pediAcaEnCurso) return; // doble toque mientras carga
  pediAcaEnCurso = true;
  try {
    await sucursalesPromesa;
    if (!portadaDirectaId) { desplazarASucursales(); return; } // selector, o no cargó el JSON
    await cargarCartasEnSegundoPlano();
    await abrirCartaPorSucursal(portadaDirectaId);
  } catch (error) {
    console.warn('No se pudo abrir el pedido.', error);
    desplazarASucursales();
  } finally {
    pediAcaEnCurso = false;
  }
}

async function cargarSucursales() {
  const contenedor = document.getElementById('sucursales-lista');
  if (!contenedor) return;

  try {
    const datos = await leerSucursalesJson();

    datos.sucursales.forEach((s) => { SUCURSALES[s.id] = s; });

    // "visible": false la saca de la portada; sigue en SUCURSALES para sus links y QR.
    let visibles = datos.sucursales.filter((s) => s.visible !== false);
    if (!visibles.length) visibles = datos.sucursales;
    aplicarModoPortada(visibles);
    // La foto del esqueleto (ya pintada, es el LCP) pasa a la tarjeta real: así no se pide ni se pinta otra.
    const fotoEsqueleto = contenedor.querySelector('.sucursal-esqueleto img');
    contenedor.innerHTML = visibles.map(crearTarjetaSucursal).join('');
    const fotoNueva = contenedor.querySelector('.sucursal-card .sucursal-foto');
    if (fotoEsqueleto && fotoNueva && fotoEsqueleto.getAttribute('src') === fotoNueva.getAttribute('src')) {
      fotoEsqueleto.alt = fotoNueva.alt;
      fotoEsqueleto.className = fotoNueva.className;
      fotoEsqueleto.setAttribute('width', fotoNueva.getAttribute('width'));
      fotoEsqueleto.setAttribute('height', fotoNueva.getAttribute('height'));
      fotoNueva.replaceWith(fotoEsqueleto);
    }

    inicializarAnimacionesReveal();
    try { fidelidadActualizarLineasSucursal(); fidelidadActualizarVolver(); } catch (e) {}
    actualizarEstados();
    refrescarEstadosInicial();
    // Con la pestaña oculta no se consulta; al volver lo actualiza visibilitychange.
    setInterval(() => { if (!document.hidden) refrescarEstados(true); }, 60 * 1000);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) refrescarEstados(false);
    });
    if (!portadaDirectaId) pedirUbicacion(); // con un solo local no hay "más cercana"

    cargarCartasEnSegundoPlano();
    setTimeout(() => {
      if (!abrirDesdeURL()) abrirDesdeHash();
    }, 50);
  } catch (error) {
    window.PMArranque?.mostrarError(); // no pisa las tarjetas si ya se dibujaron
    console.error(error);
  }
}

function inicializarAnimacionesReveal() {
  const elementosParaAnimar = document.querySelectorAll('.reveal');
  // Aparece una sola vez: si se revirtiera, el translateY de .reveal cambiaría cuánto se ve
  // el elemento y en el borde superior quedaría prendiendo y apagando solo.
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      entrada.target.classList.add('visible');
      observador.unobserve(entrada.target);
    });
  }, { threshold: 0.2 });

  elementosParaAnimar.forEach((el) => observador.observe(el));
}

function minutosDesdeMedianoche(hora, minuto) {
  return hora * 60 + minuto;
}

function estaAbiertoAhora(sucursal) {
  const h = sucursal.horarios;
  const ahora = new Date();
  const diaDeHoy = ahora.getDay();
  const minutosAhora = minutosDesdeMedianoche(ahora.getHours(), ahora.getMinutes());
  const apertura = minutosDesdeMedianoche(h.apertura.hora, h.apertura.minuto);

  function cierreSegunDia(dia) {
    const esFinde = dia === 5 || dia === 6;
    const cierre = esFinde ? h.cierreFinde : h.cierreNormal;
    return minutosDesdeMedianoche(cierre.hora, cierre.minuto);
  }

  if (minutosAhora >= apertura) {
    if (diaDeHoy === 1 && h.cerradoLunes) return false;
    return true;
  }

  const diaDeAyer = (diaDeHoy + 6) % 7;
  const cierreDeAyer = cierreSegunDia(diaDeAyer);

  if (minutosAhora < cierreDeAyer) {
    if (diaDeAyer === 1 && h.cerradoLunes) return false;
    return true;
  }

  return false;
}

/* ===== Estado de sucursales: servidor (sucursal_estado) con respaldo local ===== */

const TZ_AR = 'America/Argentina/Buenos_Aires';
const ESTADO_TTL_MS = 3 * 60 * 1000;      // más viejo que esto => se usa el cálculo local
const ESTADO_CACHE_MS = 20 * 1000;        // caché corta entre consultas no forzadas
const ESTADOS_SUCURSAL = {};
let estadosPromesa = null;
let estadosUltimaCarga = 0;
let programarMaxDias = 15;
let programarMaxDiasCargado = false;

const formateadorAR = new Intl.DateTimeFormat('es-AR', {
  timeZone: TZ_AR, year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
});

function partesAR(fecha) {
  const p = {};
  formateadorAR.formatToParts(fecha).forEach((x) => { p[x.type] = x.value; });
  return { y: p.year, m: p.month, d: p.day, hh: p.hour, mm: p.minute };
}
function claveDiaAR(fecha) { const p = partesAR(fecha); return `${p.y}-${p.m}-${p.d}`; }
function diaMesAR(fecha) { const p = partesAR(fecha); return `${p.d}/${p.m}`; }
function horaAR(fecha) { const p = partesAR(fecha); return `${p.hh}:${p.mm}`; }

function estadoLocalSucursal(sucursal) {
  const abierto = estaAbiertoAhora(sucursal);
  let proxima = null;
  const a = sucursal.horarios && sucursal.horarios.apertura;
  if (!abierto && a) {
    const d = new Date();
    d.setHours(a.hora, a.minuto, 0, 0);
    if (d.getTime() <= Date.now()) d.setDate(d.getDate() + 1);
    proxima = d;
  }
  return { abierto, motivo: abierto ? 'horario' : 'fuera_de_horario', proxima, origen: 'local' };
}

function obtenerEstadoSucursal(id) {
  const e = ESTADOS_SUCURSAL[id];
  if (e && (Date.now() - e.ts) < ESTADO_TTL_MS) return e;
  const sucursal = SUCURSALES[id];
  if (sucursal && sucursal.horarios) return estadoLocalSucursal(sucursal);
  return { abierto: true, motivo: 'horario', proxima: null, origen: 'local' };
}

// Versión corta para el chip del header de la carta: "Cerrado · abre 20:30".
function textoEstadoChip(e) {
  if (e.abierto) return 'Abierto ahora';
  const prox = e.proxima;
  if (e.motivo === 'cierre_especial' && prox) return `Cerrado hasta el ${diaMesAR(prox)}`;
  if (e.motivo === 'forzado_cerrado' || !prox) return 'Cerrado por el momento';
  const hoy = claveDiaAR(new Date());
  const manana = claveDiaAR(new Date(Date.now() + 24 * 60 * 60 * 1000));
  const dia = claveDiaAR(prox);
  const cuando = dia === hoy ? '' : (dia === manana ? 'mañana ' : `el ${diaMesAR(prox)} `);
  return `Cerrado · abre ${cuando}${horaAR(prox)}`;
}

function textoEstadoSucursal(e) {
  if (e.abierto) return 'Abierto ahora';
  const prox = e.proxima;
  if (e.motivo === 'cierre_especial' && prox) return `Cerrado hasta el ${diaMesAR(prox)}`;
  if (e.motivo === 'forzado_cerrado' || !prox) return 'Cerrado por el momento';
  const hoy = claveDiaAR(new Date());
  const manana = claveDiaAR(new Date(Date.now() + 24 * 60 * 60 * 1000));
  const dia = claveDiaAR(prox);
  const cuando = dia === hoy ? '' : (dia === manana ? 'mañana ' : `el ${diaMesAR(prox)} `);
  return `Cerrado, abrimos ${cuando}a las ${horaAR(prox)}`;
}

async function consultarEstadoServidor(id) {
  await cargarConfigNube();
  const cliente = obtenerClienteNube();
  if (!cliente) return null;
  const { data, error } = await conTiempoLimite(cliente.rpc('sucursal_estado', { p_sucursal_id: id }), 6000);
  if (error || !data || typeof data.abierto !== 'boolean') return null;
  const prox = data.proxima_apertura ? new Date(data.proxima_apertura) : null;
  return {
    abierto: data.abierto,
    motivo: String(data.motivo || ''),
    proxima: prox && !Number.isNaN(prox.getTime()) ? prox : null,
    origen: 'servidor',
    ts: Date.now(),
    ...leerModalidadesRpc(data)
  };
}

// Modalidades que devuelve sucursal_estado (si faltan, no se bloquea nada).
function leerModalidadesRpc(data) {
  const delivery = data.acepta_delivery !== false;
  const retiro = data.acepta_retiro !== false;
  if (!delivery && !retiro) return { acepta_delivery: true, acepta_retiro: true, modalidades_hoy: 'ambas' };
  return {
    acepta_delivery: delivery,
    acepta_retiro: retiro,
    modalidades_hoy: delivery && retiro ? 'ambas' : (delivery ? 'solo_delivery' : 'solo_retiro')
  };
}

function modalidadesDeEstado(e) {
  return { delivery: !e || e.acepta_delivery !== false, retiro: !e || e.acepta_retiro !== false };
}

// "Hoy" salvo que el local esté cerrado y la próxima apertura sea otro día.
function prefijoDiaEstado(e) {
  const prox = e && !e.abierto ? e.proxima : null;
  if (!prox) return 'Hoy';
  const dia = claveDiaAR(prox);
  if (dia === claveDiaAR(new Date())) return 'Hoy';
  if (dia === claveDiaAR(new Date(Date.now() + 24 * 60 * 60 * 1000))) return 'Mañana';
  return `El ${diaMesAR(prox)}`;
}

// Cartel de la tarjeta de sucursal. Abierto: "Hoy solo delivery (sin retiro en el local)".
// Cerrado con próxima apertura: "Desde las 20:30: solo delivery" (con "Mañana"/"El DD/MM" si no es hoy).
function textoCartelModalidadTarjeta(e, m) {
  if (m.delivery && m.retiro) return '';
  const solo = m.delivery ? 'solo delivery' : 'solo retiro';
  if (e && !e.abierto && e.proxima) {
    const prefijo = prefijoDiaEstado(e);
    const desde = `desde las ${horaAR(e.proxima)}`;
    return prefijo === 'Hoy' ? `${desde.charAt(0).toUpperCase()}${desde.slice(1)}: ${solo}` : `${prefijo} ${desde}: ${solo}`;
  }
  const aclaracion = m.delivery ? ' (sin retiro en el local)' : ' (sin delivery)';
  return `${prefijoDiaEstado(e)} ${solo}${aclaracion}`;
}

function textoSoloModalidad(m) {
  if (m.delivery && m.retiro) return '';
  return m.delivery ? 'solo delivery' : 'solo retiro';
}

// Texto corto de la pastilla de la tarjeta: "Hoy solo delivery", "Mañana solo retiro", "El 10/11 solo delivery".
function textoCortoModalidadTarjeta(e, m) {
  const solo = textoSoloModalidad(m);
  return solo ? `${prefijoDiaEstado(e)} ${solo}` : '';
}

function refrescarEstados(forzar) {
  if (estadosPromesa) return estadosPromesa;
  if (!forzar && (Date.now() - estadosUltimaCarga) < ESTADO_CACHE_MS) return Promise.resolve();
  estadosPromesa = (async () => {
    try {
      const operativas = Object.keys(SUCURSALES).filter((id) => sucursalOperativaId(id) === id);
      await Promise.all(operativas.map(async (id) => {
        try {
          const e = await consultarEstadoServidor(id);
          if (e) ESTADOS_SUCURSAL[id] = e;
        } catch (error) {
          console.warn('No se pudo consultar el estado de la sucursal; se usa el horario local.', error);
        }
      }));
    } finally {
      estadosUltimaCarga = Date.now();
      estadosPromesa = null;
      actualizarEstados();
    }
  })();
  return estadosPromesa;
}

// Primera consulta de estado, con reintentos. Aparte de refrescarEstados para no demorar el checkout, que la espera.
async function refrescarEstadosInicial() {
  await refrescarEstados(true);
  for (const ms of ESPERAS_REINTENTO_MS) {
    const falta = Object.keys(SUCURSALES)
      .some((id) => sucursalOperativaId(id) === id && !ESTADOS_SUCURSAL[id]);
    if (!falta) return;
    await esperar(ms);
    await refrescarEstados(true);
  }
}

// Píldora de estado bajo el lema (modo directo): "Abierto ahora" / "Cerrado, abrimos…". Cerrado suma
// una línea chica. Sin respuesta del servidor no se muestra (el lugar queda reservado).
function actualizarEstadoPortada() {
  const caja = document.getElementById('portada-estado');
  if (!caja) return;
  const e = portadaDirectaId ? obtenerEstadoSucursal(sucursalOperativaId(portadaDirectaId)) : null;
  const hay = !!(e && e.origen === 'servidor');
  caja.classList.toggle('sin-dato', !hay);
  const badge = caja.querySelector('[data-pe-badge]');
  const texto = caja.querySelector('[data-pe-texto]');
  const sub = caja.querySelector('[data-pe-sub]');
  const nuevo = hay ? textoEstadoSucursal(e) : '';
  if (texto && texto.textContent !== nuevo) texto.textContent = nuevo; // role="status": no re-anunciar lo mismo
  if (badge) {
    badge.classList.toggle('abierto', hay && e.abierto);
    badge.classList.toggle('cerrado', hay && !e.abierto);
  }
  if (sub) sub.hidden = !(hay && !e.abierto);
}

function actualizarEstados() {
  actualizarEstadoPortada();
  document.querySelectorAll('.sucursal-card').forEach((tarjeta) => {
    const id = tarjeta.dataset.sucursal;
    if (!SUCURSALES[id]) return;

    const badge = tarjeta.querySelector('[data-estado]');
    if (!badge) return;
    const textoEstado = badge.querySelector('[data-estado-texto]');
    const e = obtenerEstadoSucursal(sucursalOperativaId(id));

    // Sin respuesta del servidor no se muestra: el horario local no sabe de cierres cargados en el admin.
    badge.style.visibility = e.origen === 'servidor' ? '' : 'hidden';
    textoEstado.textContent = textoEstadoSucursal(e);
    badge.classList.toggle('abierto', e.abierto);
    badge.classList.toggle('cerrado', !e.abierto);

    const modEl = tarjeta.querySelector('[data-modalidad-hoy]');
    if (modEl) {
      const m = modalidadesDeEstado(e);
      const detalle = textoCartelModalidadTarjeta(e, m);
      const corto = textoCortoModalidadTarjeta(e, m);
      const textoEl = modEl.querySelector('[data-modalidad-texto]');
      const iconoEl = modEl.querySelector('[data-modalidad-icono]');
      // Pastilla corta sobre la foto; el detalle ("Desde las 20:30...") va en title y aria-label.
      if (textoEl) textoEl.textContent = corto;
      if (iconoEl) iconoEl.innerHTML = corto ? (m.delivery ? ICONO_MOTO : ICONO_LOCAL) : '';
      if (detalle) {
        modEl.title = detalle.charAt(0).toUpperCase() + detalle.slice(1);
        modEl.setAttribute('aria-label', modEl.title);
      } else {
        modEl.removeAttribute('title');
        modEl.removeAttribute('aria-label');
      }
      modEl.hidden = !corto;
    }
  });
  try { actualizarVistaEstadoCarta(); } catch (error) {}
}

/* ===== Carta / checkout: cartel de cerrado y selector de pedido programado ===== */

function actualizarVistaEstadoCarta() {
  if (!cartaActualSucursalId || !SUCURSALES[cartaActualSucursalId]) return;
  const e = obtenerEstadoSucursal(cartaActualSucursalId);

  const estadoEl = document.getElementById('carta-estado');
  if (estadoEl) {
    estadoEl.textContent = textoEstadoChip(e);
    estadoEl.hidden = e.origen !== 'servidor';
    estadoEl.classList.toggle('abierto', e.abierto);
    estadoEl.classList.toggle('cerrado', !e.abierto);
  }

  // Pantalla de modalidad: con la sucursal cerrada, Delivery aclara que se puede programar.
  const notaModalidad = document.getElementById('carta-modalidad-cerrado');
  if (notaModalidad) notaModalidad.hidden = e.abierto;

  // El aviso de "cerrado" vive solo en el checkout (el chip del header ya lo dice).
  const avisoCheckout = document.getElementById('checkout-aviso-cerrado');
  if (avisoCheckout) avisoCheckout.hidden = e.abierto || esCartaSoloLectura();

  const chipMod = document.getElementById('carta-chip-modalidad');
  if (chipMod) {
    const m = modalidadesDeEstado(e);
    const solo = textoSoloModalidad(m);
    const prefijo = prefijoDiaEstado(e);
    chipMod.textContent = solo
      ? `${m.delivery ? '🛵' : '🏪'} ${prefijo === 'Hoy' ? 'Solo' : `${prefijo} solo`} ${m.delivery ? 'delivery' : 'retiro'}`
      : '';
    chipMod.hidden = !solo || esCartaSoloLectura();
  }

  try { cartelCuponRender(); } catch (e) {}
  actualizarProgramarUI();
}

// "hoy a las 20:30" / "mañana a las 20:30" / "el 10/11 a las 20:30"
function cuandoTextoAR(d) {
  const hoy = claveDiaAR(new Date());
  const manana = claveDiaAR(new Date(Date.now() + 24 * 60 * 60 * 1000));
  const dia = claveDiaAR(d);
  const cuando = dia === hoy ? 'hoy' : (dia === manana ? 'mañana' : `el ${diaMesAR(d)}`);
  return `${cuando} a las ${horaAR(d)}`;
}

// Próxima apertura usable como opción rápida (null si no hay una útil).
function opcionRapidaProgramar(e) {
  if (e.abierto || e.motivo === 'forzado_cerrado' || !e.proxima) return null;
  const t = e.proxima.getTime();
  if (t <= Date.now() || t > Date.now() + programarMaxDias * 24 * 60 * 60 * 1000) return null;
  return e.proxima;
}

function actualizarProgramarUI() {
  const check = document.getElementById('checkout-programar-check');
  const campos = document.getElementById('checkout-programar-campos');
  if (!check || !campos || !cartaActualSucursalId) return;
  const e = obtenerEstadoSucursal(cartaActualSucursalId);
  const sucursal = SUCURSALES[cartaActualSucursalId];
  const labelCheck = document.getElementById('programar-check-label');
  const opciones = document.getElementById('programar-opciones');
  const radioRapido = document.getElementById('programar-modo-rapido');
  const radioOtro = document.getElementById('programar-modo-otro');
  const opcionRapida = document.getElementById('programar-opcion-rapida');
  const horarioEl = document.getElementById('checkout-horario');
  const rapida = opcionRapidaProgramar(e);

  if (horarioEl) {
    const txt = !e.abierto && sucursal && sucursal.horarioTexto ? `Horario de atención: ${sucursal.horarioTexto}` : '';
    horarioEl.textContent = txt;
    horarioEl.hidden = !txt;
  }

  if (!e.abierto) {
    // Cerrado: solo se puede dejar el pedido programado (opciones tipo radio).
    if (!check.checked) check.dataset.forzado = '1';
    check.checked = true;
    check.disabled = true;
    if (labelCheck) labelCheck.hidden = true;
    if (opciones) opciones.hidden = false;
    if (opcionRapida) opcionRapida.hidden = !rapida;
    const textoRapido = document.getElementById('programar-rapido-texto');
    if (textoRapido && rapida) {
      const t = cuandoTextoAR(rapida);
      textoRapido.textContent = t.charAt(0).toUpperCase() + t.slice(1);
    }
    if (radioRapido && radioOtro) {
      if (!rapida) radioRapido.checked = false;
      if (!radioRapido.checked && !radioOtro.checked) (rapida ? radioRapido : radioOtro).checked = true;
    }
    campos.hidden = !(radioOtro && radioOtro.checked);
  } else {
    check.disabled = false;
    if (check.dataset.forzado === '1') {
      check.checked = false;
      delete check.dataset.forzado;
    }
    if (labelCheck) labelCheck.hidden = false;
    if (opciones) opciones.hidden = true;
    campos.hidden = !check.checked;
  }
  if (!campos.hidden) prepararCamposProgramar();
  actualizarResumenProgramar();
}

function actualizarResumenProgramar() {
  const el = document.getElementById('programar-resumen');
  if (!el || !cartaActualSucursalId) return;
  const e = obtenerEstadoSucursal(cartaActualSucursalId);
  let fecha = null;
  let error = '';
  if (!e.abierto) {
    if (document.getElementById('programar-modo-rapido')?.checked) {
      fecha = opcionRapidaProgramar(e);
    } else {
      // Misma validación que el envío. El horario de atención lo valida el servidor.
      const prog = leerProgramadoCheckout();
      if (prog.error) error = prog.error;
      else if (prog.fecha) fecha = prog.fecha;
    }
  }
  mostrarValidacionProgramar(error);
  el.textContent = fecha ? `Tu pedido se programa para ${cuandoTextoAR(fecha)}. Lo confirmamos cuando abramos.` : '';
  el.hidden = !fecha;
  actualizarBotonEnvioCheckout(e, fecha);
  programarConsultaModalidades();
}

// Solo pisa o borra su propio mensaje: un rechazo del servidor queda como está.
function mostrarValidacionProgramar(mensaje) {
  const err = document.getElementById('programar-error');
  if (!err) return;
  if (mensaje) {
    err.textContent = mensaje;
    err.hidden = false;
    err.dataset.validacion = '1';
  } else if (err.dataset.validacion) {
    limpiarErrorProgramar();
  }
}

// Botón principal del checkout: cerrado = "Programar para las 20:30"; abierto = texto original.
// Solo cambia el texto, el envío y su lógica son los de siempre.
function actualizarBotonEnvioCheckout(e, fecha) {
  const boton = document.getElementById('checkout-btn-enviar');
  const nota = document.getElementById('checkout-boton-nota');
  if (!boton || boton.disabled) return; // mientras guarda, no se pisa "GUARDANDO PEDIDO..."
  if (!boton.dataset.textoBase) boton.dataset.textoBase = boton.textContent.trim();
  if (e.abierto) {
    boton.textContent = boton.dataset.textoBase;
    if (nota) nota.hidden = true;
    return;
  }
  // Corto, porque al lado va el total: "Programar 20:30", "Programar mañana 20:30".
  let texto = '⏰ Programar pedido';
  if (fecha) {
    const hoy = claveDiaAR(new Date()) === claveDiaAR(fecha);
    const cuando = hoy ? horaAR(fecha) : cuandoTextoAR(fecha).replace(/^el /, '').replace(' a las ', ' ');
    texto = `⏰ Programar ${cuando}`;
  }
  boton.textContent = texto;
  if (nota) nota.hidden = false;
}

/* ===== Modalidades por día (delivery / retiro) en el checkout ===== */

const MODALIDADES_FECHA = {};   // `${sucursal}|${iso}` -> { delivery, retiro } (si falla: ambas)
let modalidadesTimer = null;

function claveModalidadesFecha(iso) { return `${cartaActualSucursalId}|${iso}`; }

// Modalidades aplicables: las de la fecha elegida (si se pudieron consultar) o las del estado.
function modalidadesVigentesCheckout() {
  const e = obtenerEstadoSucursal(cartaActualSucursalId);
  const prog = leerProgramadoCheckout();
  if (prog.programado && prog.iso) {
    const m = MODALIDADES_FECHA[claveModalidadesFecha(prog.iso)];
    if (m) return { ...m, fecha: prog.fecha, estado: e };
  }
  return { ...modalidadesDeEstado(e), fecha: prog.programado ? prog.fecha : null, estado: e };
}

function programarConsultaModalidades() {
  actualizarModalidadesUI();
  const prog = leerProgramadoCheckout();
  if (!prog.programado || !prog.iso || !cartaActualSucursalId) return;
  if (MODALIDADES_FECHA[claveModalidadesFecha(prog.iso)]) return;
  clearTimeout(modalidadesTimer);
  modalidadesTimer = setTimeout(async () => {
    const sucursalId = cartaActualSucursalId;
    const iso = prog.iso;
    let m = { delivery: true, retiro: true };   // si falla, no se bloquea: decide el servidor
    try {
      await cargarConfigNube();
      const cliente = obtenerClienteNube();
      if (cliente) {
        const { data, error } = await conTiempoLimite(
          cliente.rpc('sucursal_estado', { p_sucursal_id: sucursalId, p_ahora: iso }), 6000
        );
        if (!error && data && typeof data.abierto === 'boolean') {
          const r = leerModalidadesRpc(data);
          m = { delivery: r.acepta_delivery, retiro: r.acepta_retiro };
        }
      }
    } catch (error) {}
    MODALIDADES_FECHA[`${sucursalId}|${iso}`] = m;
    if (sucursalId === cartaActualSucursalId) actualizarModalidadesUI();
  }, 350);
}

// Dirección y "Cómo llegar" del local donde se retira (solo con Retiro elegido).
function actualizarRetiroInfo() {
  const caja = document.getElementById('retiro-info');
  if (!caja) return;
  const sucursal = SUCURSALES[cartaActualSucursalId];
  const visible = !!sucursal && !checkoutEsDelivery();
  caja.hidden = !visible;
  if (!visible) return;
  document.getElementById('retiro-direccion').textContent = sucursal.direccion || '';
  const enlace = document.getElementById('retiro-como-llegar');
  const url = PM.urlExternaSegura(sucursal.maps_url, '');
  enlace.hidden = !url;
  if (url) enlace.href = url;
}

function actualizarModalidadesUI() {
  const btnDelivery = document.querySelector('[data-tipo-entrega="delivery"]');
  const btnRetiro = document.querySelector('[data-tipo-entrega="retiro"]');
  const aviso = document.getElementById('entrega-aviso');
  if (!btnDelivery || !btnRetiro || !cartaActualSucursalId) return;
  const v = modalidadesVigentesCheckout();
  const solo = textoSoloModalidad(v);

  btnDelivery.disabled = !v.delivery;
  btnRetiro.disabled = !v.retiro;
  btnDelivery.setAttribute('aria-disabled', v.delivery ? 'false' : 'true');
  btnRetiro.setAttribute('aria-disabled', v.retiro ? 'false' : 'true');

  let cambio = '';
  const activo = document.querySelector('[data-tipo-entrega].activa');
  const activoNoDisponible = !!(activo && activo.disabled);
  if (activoNoDisponible || !activo) {
    const destino = v.delivery ? btnDelivery : btnRetiro;
    if (destino !== activo) {
      destino.click();
      if (activoNoDisponible) cambio = ` Cambiamos tu elección a ${v.delivery ? 'Delivery' : 'Retiro'}.`;
    }
  }

  if (aviso) {
    let prefijo;
    if (v.fecha) prefijo = claveDiaAR(v.fecha) === claveDiaAR(new Date()) ? 'Hoy' : 'Ese día';
    else prefijo = prefijoDiaEstado(v.estado);
    const base = solo ? `${prefijo} este local ${v.delivery ? 'solo hace delivery' : 'solo hace retiro'}.` : '';
    // El aviso de cambio se conserva mientras siga la restricción.
    if (cambio) aviso.dataset.cambio = cambio;
    else if (!solo) delete aviso.dataset.cambio;
    aviso.textContent = base ? `${base}${aviso.dataset.cambio || ''}` : '';
    aviso.hidden = !base;
  }
  actualizarRetiroInfo();
}

function mostrarErrorModalidad(mensaje) {
  const err = document.getElementById('entrega-error');
  if (!err) return;
  err.textContent = mensaje;
  err.hidden = false;
  const reducir = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  err.scrollIntoView({ behavior: reducir ? 'auto' : 'smooth', block: 'center' });
}

function limpiarErrorModalidad() {
  const err = document.getElementById('entrega-error');
  if (err) { err.textContent = ''; err.hidden = true; }
}

function armarFechaAR(clave, hora, minuto) {
  const pad = (n) => String(n).padStart(2, '0');
  return new Date(`${clave}T${pad(hora)}:${pad(minuto)}:00-03:00`);
}

function prepararCamposProgramar() {
  const fecha = document.getElementById('programar-fecha');
  const hora = document.getElementById('programar-hora');
  const ayuda = document.getElementById('programar-ayuda');
  if (!fecha || !hora) return;
  const sucursal = SUCURSALES[cartaActualSucursalId];
  const e = obtenerEstadoSucursal(cartaActualSucursalId);

  fecha.min = claveDiaAR(new Date());
  fecha.max = claveDiaAR(new Date(Date.now() + programarMaxDias * 24 * 60 * 60 * 1000));

  if (!fecha.value || !hora.value) {
    let porDefecto = e.proxima;
    if (!porDefecto) {
      const a = (sucursal && sucursal.horarios && sucursal.horarios.apertura) || { hora: 20, minuto: 30 };
      const base = e.abierto ? new Date(Date.now() + 24 * 60 * 60 * 1000) : new Date();
      porDefecto = armarFechaAR(claveDiaAR(base), a.hora, a.minuto);
    }
    fecha.value = claveDiaAR(porDefecto);
    hora.value = horaAR(porDefecto);
  }
  if (ayuda) {
    const previo = !e.abierto && !opcionRapidaProgramar(e) ? `${textoEstadoSucursal(e)}. ` : '';
    ayuda.textContent = `${previo}Podés elegir hasta ${programarMaxDias} días adelante, dentro de nuestro horario${sucursal && sucursal.horarioTexto ? ` (${sucursal.horarioTexto})` : ''}. Lo confirmamos cuando abramos.`;
  }
}

async function cargarProgramarMaxDias() {
  if (programarMaxDiasCargado) return;
  programarMaxDiasCargado = true;
  try {
    await cargarConfigNube();
    const cliente = obtenerClienteNube();
    if (!cliente) return;
    const { data, error } = await conTiempoLimite(
      cliente.from('config_negocio').select('valor').eq('clave', 'programar_max_dias').maybeSingle(),
      6000
    );
    const n = Number(data && data.valor);
    if (!error && Number.isFinite(n) && n >= 1 && n <= 90) {
      programarMaxDias = Math.floor(n);
      actualizarProgramarUI();
    }
  } catch (error) {
    programarMaxDiasCargado = false;
  }
}

function mostrarErrorProgramar(mensaje) {
  const check = document.getElementById('checkout-programar-check');
  const err = document.getElementById('programar-error');
  if (check && !check.checked) check.checked = true;
  actualizarProgramarUI();
  if (err) {
    err.textContent = mensaje;
    err.hidden = false;
    delete err.dataset.validacion;
  }
  const bloque = document.getElementById('checkout-programar');
  if (bloque) {
    const reducir = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    bloque.scrollIntoView({ behavior: reducir ? 'auto' : 'smooth', block: 'center' });
  }
}

function limpiarErrorProgramar() {
  const err = document.getElementById('programar-error');
  if (err) { err.textContent = ''; err.hidden = true; delete err.dataset.validacion; }
}

// Validación solo de ayuda: el servidor decide.
function leerProgramadoCheckout() {
  const check = document.getElementById('checkout-programar-check');
  if (!check || !check.checked) return { programado: false };
  const estado = cartaActualSucursalId ? obtenerEstadoSucursal(cartaActualSucursalId) : null;
  if (estado && !estado.abierto && document.getElementById('programar-modo-rapido')?.checked) {
    const rapida = opcionRapidaProgramar(estado);
    if (rapida) {
      const p = partesAR(rapida);
      return { programado: true, iso: `${p.y}-${p.m}-${p.d}T${p.hh}:${p.mm}:00-03:00`, fecha: rapida };
    }
  }
  const f = document.getElementById('programar-fecha')?.value;
  const h = document.getElementById('programar-hora')?.value;
  if (!f || !h) return { programado: true, error: 'Elegí la fecha y la hora para tu pedido.' };
  const hm = h.slice(0, 5);
  const fecha = new Date(`${f}T${hm}:00-03:00`);
  if (Number.isNaN(fecha.getTime())) return { programado: true, error: 'La fecha u hora no son válidas.' };
  if (fecha.getTime() <= Date.now()) return { programado: true, error: 'La fecha y la hora tienen que ser futuras.' };
  if (fecha.getTime() > Date.now() + programarMaxDias * 24 * 60 * 60 * 1000) {
    return { programado: true, error: `Solo podés programar hasta ${programarMaxDias} días adelante.` };
  }
  return { programado: true, iso: `${f}T${hm}:00-03:00`, fecha };
}

function resetearProgramarCheckout() {
  const check = document.getElementById('checkout-programar-check');
  const fecha = document.getElementById('programar-fecha');
  const hora = document.getElementById('programar-hora');
  if (check) { check.checked = false; delete check.dataset.forzado; }
  if (fecha) fecha.value = '';
  if (hora) hora.value = '';
  document.querySelectorAll('input[name="programar-modo"]').forEach((r) => { r.checked = false; });
  limpiarErrorProgramar();
  actualizarProgramarUI();
}

document.getElementById('checkout-programar-check')?.addEventListener('change', () => {
  limpiarErrorProgramar();
  actualizarProgramarUI();
});
['programar-fecha', 'programar-hora'].forEach((idEl) => {
  document.getElementById(idEl)?.addEventListener('input', () => {
    limpiarErrorProgramar();
    actualizarResumenProgramar();
  });
});
document.querySelectorAll('input[name="programar-modo"]').forEach((r) => {
  r.addEventListener('change', () => {
    limpiarErrorProgramar();
    actualizarProgramarUI();
  });
});

function esRechazoPorModalidad(error) {
  return /solo recibe pedidos|solo hace (delivery|retiro)|modalidad/i.test(String((error && error.message) || ''));
}

function esRechazoPorHorario(error) {
  return /cerrado|programar|programad|horario de atenci|futuras|d[ií]as adelante/i.test(String((error && error.message) || ''));
}

function calcularDistanciaKm(lat1, lng1, lat2, lng2) {
  const radioTierraKm = 6371;
  const gradosARadianes = (grados) => grados * (Math.PI / 180);
  const diferenciaLat = gradosARadianes(lat2 - lat1);
  const diferenciaLng = gradosARadianes(lng2 - lng1);

  const a =
    Math.sin(diferenciaLat / 2) * Math.sin(diferenciaLat / 2) +
    Math.cos(gradosARadianes(lat1)) *
      Math.cos(gradosARadianes(lat2)) *
      Math.sin(diferenciaLng / 2) *
      Math.sin(diferenciaLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return radioTierraKm * c;
}

function mostrarToastCercania(tarjetaCercana) {
  const toast = document.getElementById('toast-ubicacion');
  if (!toast) return;

  toast.textContent = 'Encontramos la sucursal más cercana para vos';
  toast.hidden = false;
  requestAnimationFrame(() => toast.classList.add('visible'));

  tarjetaCercana.classList.add('destacada');

  setTimeout(() => {
    toast.classList.remove('visible');
    tarjetaCercana.classList.remove('destacada');
  }, 1600);

  setTimeout(() => { toast.hidden = true; }, 2000);
}

function mostrarDistancias(latUsuario, lngUsuario) {
  const contenedor = document.getElementById('sucursales-lista');
  if (!contenedor) return;
  const tarjetas = Array.from(contenedor.querySelectorAll('.sucursal-card'));

  const tarjetasConDistancia = tarjetas.map((tarjeta) => {
    const lat = parseFloat(tarjeta.dataset.lat);
    const lng = parseFloat(tarjeta.dataset.lng);
    const distancia = calcularDistanciaKm(latUsuario, lngUsuario, lat, lng);
    return { tarjeta, distancia };
  }).filter(({ distancia }) => Number.isFinite(distancia));

  tarjetasConDistancia.forEach(({ tarjeta, distancia }) => {
    const elementoDistancia = tarjeta.querySelector('[data-distancia]');
    if (!elementoDistancia) return;
    const textoDistancia = elementoDistancia.querySelector('[data-distancia-texto]');
    if (!textoDistancia) return;
    textoDistancia.textContent = `A ${distancia.toFixed(1).replace('.', ',')} km de vos`;
    elementoDistancia.hidden = false;
  });

  // Con una sola sucursal ubicable no hay "más cercana": ni orden, ni etiqueta, ni aviso.
  if (tarjetasConDistancia.length < 2) return;

  tarjetasConDistancia.sort((a, b) => a.distancia - b.distancia);

  const posicionesAntes = new Map();
  tarjetas.forEach((tarjeta) => {
    posicionesAntes.set(tarjeta, tarjeta.getBoundingClientRect());
  });

  tarjetasConDistancia.forEach(({ tarjeta }) => {
    contenedor.appendChild(tarjeta);
  });

  tarjetas.forEach((tarjeta) => {
    const b = tarjeta.querySelector('.badge-cercana');
    if (b) b.hidden = true;
  });
  if (tarjetasConDistancia[0]) {
    const tarjetaMasCercana = tarjetasConDistancia[0].tarjeta;
    const bc = tarjetaMasCercana.querySelector('.badge-cercana');
    if (bc) bc.hidden = false;

    tarjetas.forEach((tarjeta) => {
      const posicionAntes = posicionesAntes.get(tarjeta);
      if (!posicionAntes) return;
      const posicionDespues = tarjeta.getBoundingClientRect();

      const diferenciaX = posicionAntes.left - posicionDespues.left;
      const diferenciaY = posicionAntes.top - posicionDespues.top;

      if (diferenciaX || diferenciaY) {
        tarjeta.style.transition = 'none';
        tarjeta.style.transform = `translate(${diferenciaX}px, ${diferenciaY}px)`;

        requestAnimationFrame(() => {
          tarjeta.style.transition = 'transform 0.6s ease';
          tarjeta.style.transform = '';
        });
      }
    });

    mostrarToastCercania(tarjetaMasCercana);
  }
}

function pedirUbicacion() {
  if (!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(
    (posicion) => {
      mostrarDistancias(posicion.coords.latitude, posicion.coords.longitude);
    },
    () => {}
  );
}

/* ===== Navbar y Scroll Suave de Sucursales ===== */

const navbar = document.querySelector('.navbar');
if (navbar) {
  let navbarTick = false; // una sola actualización por cuadro
  window.addEventListener('scroll', () => {
    if (navbarTick) return;
    navbarTick = true;
    requestAnimationFrame(() => {
      navbarTick = false;
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });
  }, { passive: true });
}

// Scroll a sucursales: descuenta cartel del cupón y navbar. Con encargos de Navidad frena en
// ese cartel; si no, en #sucursales-lista menos el bloque de título.
function medirNavbarSucursales() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  // Al llegar abajo el navbar queda compacto (-10px de padding); medimos ese alto final.
  const alto = nav.offsetHeight - (nav.classList.contains('scrolled') ? 0 : 10);
  document.documentElement.style.setProperty('--navbar-alto', alto + 'px');
}

function posicionScrollSucursales() {
  const lista = document.getElementById('sucursales-lista');
  const titulo = document.querySelector('#sucursales .titulo-seccion');
  if (!lista) return null;
  // Alto real del navbar ya compacto (al llegar abajo pierde 10px de padding).
  const nav = document.querySelector('.navbar');
  const altoNav = nav ? nav.offsetHeight - (nav.classList.contains('scrolled') ? 0 : 10) : 0;
  const altoBarras = altoNav; // la píldora del cupón ya no es fija: va en el hero
  const navidad = document.getElementById('encargos-entrada');
  if (navidad && !navidad.hidden) {
    return Math.max(0, Math.round(navidad.getBoundingClientRect().top + window.scrollY - altoBarras - 8));
  }
  // offsetHeight ignora el translateY de .reveal, así el destino no se mueve durante la animación.
  const altoTitulo = titulo
    ? titulo.offsetHeight + (parseFloat(getComputedStyle(titulo).marginBottom) || 0)
    : 0;
  const topLista = lista.getBoundingClientRect().top + window.scrollY;
  return Math.max(0, Math.round(topLista - altoBarras - altoTitulo - 8));
}

function desplazarASucursales(e) {
  if (e && typeof e.preventDefault === 'function') e.preventDefault();
  if (!document.getElementById('sucursales-lista')) return;
  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  medirNavbarSucursales();
  window.scrollTo({ top: posicionScrollSucursales(), behavior: reducido ? 'auto' : 'smooth' });
  // Reajuste al terminar: imágenes/tarjetas dinámicas o la barra del navegador pueden mover el destino.
  let hecho = false;
  const reajustar = () => {
    if (hecho) return;
    hecho = true;
    medirNavbarSucursales();
    const destino = posicionScrollSucursales();
    if (destino !== null && Math.abs(window.scrollY - destino) > 2) {
      window.scrollTo({ top: destino, behavior: 'auto' });
    }
  };
  if ('onscrollend' in window) {
    window.addEventListener('scrollend', () => setTimeout(reajustar, 50), { once: true });
  }
  setTimeout(reajustar, reducido ? 100 : 900);
}

// Hash directo (#sucursales) al cargar: mismo ajuste cuando termina de cargar todo.
window.addEventListener('load', () => {
  if (location.hash === '#sucursales') setTimeout(() => desplazarASucursales(), 150);
});
window.addEventListener('resize', medirNavbarSucursales);
medirNavbarSucursales();

// Vinculación automática para botones o enlaces que llevan a sucursales
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-pedi-aca]') && document.body.classList.contains('portada-directa')) {
    e.preventDefault();
    trackearClicPortada('pedi_aca', sucursalPortada()); // antes de cargar la carta: queda aunque la carga falle
    pediAca();
    return;
  }
  // Foto del local (solo existe en modo directo): mismo flujo que "Pedí acá".
  if (e.target.closest('[data-tarjeta-local]')) {
    trackearClicPortada('tarjeta_local', sucursalPortada());
    pediAca();
    return;
  }
  const enlaceSucursales = e.target.closest('a[href="#sucursales"], .btn-elegir-sucursal');
  if (enlaceSucursales) {
    desplazarASucursales(e);
  }
});

/* ===== Modal de Carta ===== */

const cartaOverlay = document.getElementById('carta-overlay');
const cartaPanel = document.getElementById('carta-panel');
const cartaCerrar = document.getElementById('carta-cerrar');
const cartaTituloSucursalEl = document.getElementById('carta-titulo-sucursal');
const cartaEtapaModalidad = document.getElementById('carta-etapa-modalidad');
const cartaEtapaCategorias = document.getElementById('carta-etapa-categorias');
const cartaEtapaProductos = document.getElementById('carta-etapa-productos');
const cartaListaCategoriasVertical = document.getElementById('carta-lista-categorias-vertical');
const cartaCategoriasHoriz = document.getElementById('carta-categorias-horiz');
const cartaTituloCategoriaActiva = document.getElementById('carta-titulo-categoria-activa');
const cartaProductosLista = document.getElementById('carta-productos-lista');
const cartaVolverCategorias = document.getElementById('carta-volver-categorias');
const cartaVolverModalidad = document.getElementById('carta-volver-modalidad');
const cartaWhatsappWrap = document.getElementById('carta-whatsapp-wrap');
const cartaWhatsapp = document.getElementById('carta-whatsapp');

let cartaAbierta = false;
let ultimoFoco = null;
let scrollYActual = 0;
let cartaActualData = null;
let cartaActualSucursalId = null;
let categoriaActivaIndex = -1;
let cartaModalidadSeleccionada = null;
let cartaRequiereModalidad = false;
let modoCartaForzado = null;
let scrollBloqueado = false;

function bloquearScrollFondo() {
  if (scrollBloqueado) return;
  scrollYActual = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
  document.documentElement.style.scrollBehavior = 'auto';
  document.body.style.scrollBehavior = 'auto';
  document.body.style.position = 'fixed';
  document.body.style.top = `-${scrollYActual}px`;
  document.body.style.left = '0';
  document.body.style.right = '0';
  document.body.style.width = '100%';
  scrollBloqueado = true;
}

function desbloquearScrollFondo() {
  if (!scrollBloqueado && document.body.style.position !== 'fixed') return;
  const y = scrollYActual;
  document.body.style.position = '';
  document.body.style.top = '';
  document.body.style.left = '';
  document.body.style.right = '';
  document.body.style.width = '';
  scrollBloqueado = false;
  try {
    document.documentElement.style.scrollBehavior = 'auto';
    document.body.style.scrollBehavior = 'auto';
    window.scrollTo(0, y);
  } catch (e) {
    try { window.scrollTo(0, y); } catch (e2) {}
  }
}

function mostrarEtapaModalidad() {
  if (cartaEtapaModalidad) cartaEtapaModalidad.classList.add('carta-etapa-activa');
  if (cartaEtapaCategorias) cartaEtapaCategorias.classList.remove('carta-etapa-activa');
  if (cartaEtapaProductos) cartaEtapaProductos.classList.remove('carta-etapa-activa');
  try { fidelidadSetEtapaVisible(false); } catch (e) {}
}

function mostrarEtapaCategorias() {
  if (cartaEtapaModalidad) cartaEtapaModalidad.classList.remove('carta-etapa-activa');
  if (cartaEtapaCategorias) cartaEtapaCategorias.classList.add('carta-etapa-activa');
  if (cartaEtapaProductos) cartaEtapaProductos.classList.remove('carta-etapa-activa');
  try { fidelidadSetEtapaVisible(true); } catch (e) {}
}

function mostrarEtapaProductos() {
  if (cartaEtapaModalidad) cartaEtapaModalidad.classList.remove('carta-etapa-activa');
  if (cartaEtapaCategorias) cartaEtapaCategorias.classList.remove('carta-etapa-activa');
  if (cartaEtapaProductos) cartaEtapaProductos.classList.add('carta-etapa-activa');
  try { fidelidadSetEtapaVisible(true); } catch (e) {}
}

function esCartaSoloLectura() {
  return cartaModalidadSeleccionada === 'mesa';
}

function cartaPermitePedidos() {
  return !esCartaSoloLectura() && (!cartaRequiereModalidad || !!cartaModalidadSeleccionada);
}

function aplicarModoVisualizacionCarta() {
  const soloLectura = esCartaSoloLectura();
  document.body.classList.toggle('carta-modo-mesa', soloLectura);

  if (soloLectura) {
    if (CARRITO.length > 0) {
      CARRITO = [];
      resetearDireccionCheckout();
    }
    cerrarModalCheckout();
    if (cartaWhatsapp) {
      cartaWhatsapp.onclick = null;
      cartaWhatsapp.removeAttribute('onclick');
      cartaWhatsapp.removeAttribute('role');
    }
  }

  try { cartelCuponRender(); } catch (e) {}
  actualizarBotonFlotanteWhatsapp();
  // Al volver desde mesa la modalidad se limpia recién acá: el chip puede reaparecer.
  try { fidelidadActualizarChip(); } catch (e) {}
}

let cartaOrigenScrollY = null;
let cartaCerrandoProgramaticamente = false;
let confirmacionResolver = null;
let confirmacionFocoAnterior = null;
let confirmandoCierreCarta = false;

// Aviso breve no bloqueante (reemplaza alert).
function mostrarAvisoPM(texto) {
  let cont = document.getElementById('pm-avisos');
  if (!cont) {
    cont = document.createElement('div');
    cont.id = 'pm-avisos';
    cont.className = 'pm-avisos';
    cont.setAttribute('role', 'status');
    cont.setAttribute('aria-live', 'polite');
    document.body.appendChild(cont);
  }
  const t = document.createElement('div');
  t.className = 'pm-aviso';
  t.textContent = String(texto || '');
  cont.appendChild(t);
  setTimeout(() => t.remove(), 5000);
}

function confirmarAccion(opciones = {}) {
  const overlay = document.getElementById('confirmacion-overlay');
  const panel = document.getElementById('confirmacion-panel');
  const tituloEl = document.getElementById('confirmacion-titulo');
  const mensajeEl = document.getElementById('confirmacion-mensaje');
  const aceptarBtn = document.getElementById('confirmacion-aceptar');
  const cancelarBtn = document.getElementById('confirmacion-cancelar');

  if (!overlay || !panel || !tituloEl || !mensajeEl || !aceptarBtn || !cancelarBtn) {
    const confirmado = typeof window.confirm === 'function' && window.confirm(opciones.mensaje || '');
    return Promise.resolve(confirmado ? 'aceptar' : null);
  }

  if (confirmacionResolver) resolverConfirmacion(null);

  return new Promise(resolve => {
    confirmacionFocoAnterior = document.activeElement;
    tituloEl.textContent = opciones.titulo || 'Confirmar acción';
    mensajeEl.textContent = opciones.mensaje || '';
    aceptarBtn.textContent = opciones.textoAceptar || 'Aceptar';
    cancelarBtn.textContent = opciones.textoCancelar || 'Cancelar';
    overlay.hidden = false;
    panel.hidden = false;
    document.body.classList.add('confirmacion-abierta');
    confirmacionResolver = resolve;
    requestAnimationFrame(() => {
      overlay.classList.add('visible');
      panel.classList.add('abierto');
    });
    setTimeout(() => {
      try { cancelarBtn.focus({ preventScroll: true }); } catch (e) {}
    }, 40);
  });
}

function resolverConfirmacion(resultado) {
  const resolver = confirmacionResolver;
  if (!resolver) return;
  confirmacionResolver = null;

  const overlay = document.getElementById('confirmacion-overlay');
  const panel = document.getElementById('confirmacion-panel');
  if (overlay) overlay.classList.remove('visible');
  if (panel) panel.classList.remove('abierto');
  document.body.classList.remove('confirmacion-abierta');
  setTimeout(() => {
    if (confirmacionResolver) return;
    if (overlay) overlay.hidden = true;
    if (panel) panel.hidden = true;
  }, 180);

  if (confirmacionFocoAnterior && typeof confirmacionFocoAnterior.focus === 'function') {
    try { confirmacionFocoAnterior.focus({ preventScroll: true }); } catch (e) {}
  }
  confirmacionFocoAnterior = null;
  resolver(resultado);
}

function vaciarCarrito(opciones = {}) {
  CARRITO = [];
  try { fidelidadActualizarChip(); } catch (e) {}
  cartaModalidadSeleccionada = null;
  if (opciones.resetDireccion) resetearDireccionCheckout();
  try { fidelidadResetCheckout(); } catch (e) {}
  carritoAlCerrarCheckout = null;
  cuponAplicado = null;
  mostrarLineaCupon(false);
  mostrarEstadoCupon('');
  actualizarBotonFlotanteWhatsapp();
}

async function solicitarCerrarCarta(e) {
  if (e && typeof e.preventDefault === 'function') e.preventDefault();
  if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
  if (!cartaAbierta || confirmandoCierreCarta) return;

  if (CARRITO.length === 0) {
    cerrarCarta();
    return;
  }

  const totalItems = CARRITO.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = CARRITO.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
  const detalle = `${totalItems} ${totalItems === 1 ? 'producto' : 'productos'} por ${formatearPrecioAR(totalPrecio)}`;
  confirmandoCierreCarta = true;
  const decision = await confirmarAccion({
    titulo: '¿Vaciar el carrito y salir?',
    mensaje: `Tenés ${detalle}. Podés vaciarlo o conservarlo para retomarlo después desde el acceso flotante.`,
    textoAceptar: 'Vaciar y salir',
    textoCancelar: 'Conservar carrito'
  });
  confirmandoCierreCarta = false;
  if (!decision) return;

  if (decision === 'aceptar') vaciarCarrito();
  cerrarCarta();
}

function cerrarCarta(e) {
  if (e && typeof e.preventDefault === 'function') e.preventDefault();
  if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
  if (!cartaAbierta) return;
  cartaCerrandoProgramaticamente = true;
  cartaAbierta = false;
  if (cartaPanel) { cartaPanel.hidden = true; cartaPanel.classList.remove('abierto'); }
  if (cartaOverlay) { cartaOverlay.hidden = true; cartaOverlay.classList.remove('visible'); }
  if (cartaEtapaModalidad) cartaEtapaModalidad.classList.remove('carta-etapa-activa');
  if (cartaEtapaCategorias) cartaEtapaCategorias.classList.remove('carta-etapa-activa');
  if (cartaEtapaProductos) cartaEtapaProductos.classList.remove('carta-etapa-activa');
  try { fidelidadSetEtapaVisible(false); } catch (e) {}
  if (CARRITO.length === 0) cartaModalidadSeleccionada = null;
  cartaRequiereModalidad = false;
  document.body.classList.remove('carta-modo-mesa');
  const navCatClose = document.querySelector('.carta-navegacion-categorias');
  if (navCatClose) navCatClose.style.display = 'none';
  const destinoScroll = (typeof cartaOrigenScrollY === 'number') ? cartaOrigenScrollY : scrollYActual;
  desbloquearScrollFondo();
  if (typeof destinoScroll === 'number') {
    try { window.scrollTo({ top: destinoScroll, left: 0, behavior: 'auto' }); } catch (e3) {
      try { window.scrollTo(0, destinoScroll); } catch (e4) {}
    }
  }
  cartaOrigenScrollY = null;
  try {
    if (history.replaceState) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  } catch (e2) {}
  if (ultimoFoco && typeof ultimoFoco.focus === 'function') {
    try { ultimoFoco.focus(); } catch (e5) {}
  }
  actualizarAccesoCarritoGlobal();
  setTimeout(() => { cartaCerrandoProgramaticamente = false; }, 50);
}

function abrirCartaUI() {
  if (!cartaPanel || !cartaOverlay) return;
  if (typeof cartaOrigenScrollY !== 'number') {
    cartaOrigenScrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
  }
  cartaPanel.hidden = false;
  cartaOverlay.hidden = false;
  requestAnimationFrame(() => {
    cartaPanel.classList.add('abierto');
    cartaOverlay.classList.add('visible');
    try { cartaPanel.focus({ preventScroll: true }); } catch (e) {}
  });
  bloquearScrollFondo();
  cartaAbierta = true;
  aplicarModoVisualizacionCarta();
  pmTrackAvisoCerrado('carta');
}

function construirLinkWhatsappCarta(sucursalId) {
  const sucursal = SUCURSALES[sucursalId];
  if (!sucursal) return '#';
  const numero = (sucursal.botones && sucursal.botones.whatsapp) || sucursal.whatsapp;
  if (!numero) return '#';
  const nombreNegocio = CONFIG_APP.negocio.nombre || 'Piedra Mora';
  const modalidad = cartaModalidadSeleccionada === 'mesa'
    ? ' para mesa'
    : (cartaModalidadSeleccionada === 'delivery_takeaway' ? ' para Delivery o Takeaway' : '');
  const texto = encodeURIComponent(`Hola! Quiero hacer un pedido${modalidad} en ${nombreNegocio} ${sucursal.nombre}`);
  return `https://wa.me/${numero}?text=${texto}`;
}

function obtenerCategoriasYSusProductosPorSucursal(sucursalId) {
  if (!CARTAS_UNIFICADAS || !CARTAS_UNIFICADAS.productos) return [];

  const productosSucursal = CARTAS_UNIFICADAS.productos.filter(prod =>
    Array.isArray(prod.sucursales) && prod.sucursales.includes(sucursalId)
  );

  const categoriasValidas = [];

  CARTAS_UNIFICADAS.categorias.forEach(cat => {
    // Las medias (media_de) no tienen tarjeta propia: van como opción en la tarjeta de su entera.
    // En Mesa, Promos solo lista las que tienen oferta de mesa vigente.
    // Las promos programadas o terminadas no se muestran.
    const prodsDeEstaCat = productosSucursal.filter(p => p.categoria === cat.id && !p.media_de
      && !promoFueraDeFecha(p)
      && !(cartaModalidadSeleccionada === 'mesa' && esCategoriaPromo(p) && !productoTieneOferta(p)));
    if (prodsDeEstaCat.length > 0) {
      categoriasValidas.push({
        ...cat,
        productos: prodsDeEstaCat
      });
    }
  });

  return categoriasValidas;
}

function obtenerPrecioRegularProducto(prod) {
  if (!prod || !prod.precios) return 0;

  if (cartaModalidadSeleccionada === 'mesa') {
    return prod.precios.mesa !== undefined ? prod.precios.mesa : (prod.precios.delivery || 0);
  }

  return prod.precios.delivery !== undefined ? prod.precios.delivery : (prod.precios.mesa || 0);
}

function obtenerPrecioOfertaProducto(prod) {
  if (!prod) return null;

  if (!PM.ofertaVigente(prod)) return null;

  const clave = cartaModalidadSeleccionada === 'mesa' ? 'mesa' : 'delivery';
  let valor = prod[`${clave}_oferta`];

  // Cada modalidad usa solo su propia oferta (retiro = delivery, como el servidor).
  if ((valor === undefined || valor === null) && prod.preciosOferta) {
    valor = prod.preciosOferta[clave];
  }

  if (valor === undefined || valor === null) return null;

  const precioOferta = Number(valor);
  if (!Number.isFinite(precioOferta) || precioOferta <= 0) return null;

  const precioRegular = Number(obtenerPrecioRegularProducto(prod)) || 0;
  if (precioRegular > 0 && precioOferta >= precioRegular) return null;

  return precioOferta;
}

function productoTieneOferta(prod) {
  return obtenerPrecioOfertaProducto(prod) !== null;
}

function obtenerTipoOfertaProducto(prod) {
  if (!productoTieneOferta(prod)) return null;
  const tipo = String((prod && prod.tipoOferta) || '').toLowerCase();
  if (tipo === 'semana') return 'semana';
  if (tipo === 'fecha') return 'fecha';
  return 'dia';
}

function obtenerTipoOfertaVisual(prod) {
  return obtenerTipoOfertaProducto(prod) === 'semana' ? 'semana' : 'dia';
}

function obtenerPrecioProducto(prod, sucursalId) {
  const precioOferta = obtenerPrecioOfertaProducto(prod);
  if (precioOferta !== null) return precioOferta;
  return obtenerPrecioRegularProducto(prod, sucursalId);
}

function obtenerEtiquetaOferta(prod) {
  const tipo = obtenerTipoOfertaProducto(prod);
  if (tipo === 'fecha') {
    const hasta = PM.fechaOfertaCorta(prod && prod.oferta_hasta);
    return hasta ? `Hasta el ${hasta}` : 'OFERTA';
  }
  return tipo === 'semana' ? '🔥 OFERTA DE LA SEMANA' : '⚡ OFERTA DEL DÍA';
}

/* ===== LÓGICA DE CARRITO ===== */

function obtenerItemsDeProductoEnCarrito(productoBaseId) {
  return CARRITO.filter(i => i.productoBaseId === productoBaseId);
}

function obtenerCantidadTotalEnCarrito(productoBaseId) {
  return CARRITO.filter(i => i.productoBaseId === productoBaseId)
              .reduce((acc, item) => acc + item.cantidad, 0);
}

function eliminarLineaDelCarrito(lineaId) {
  const lineaQuitada = CARRITO.find(i => i.id === lineaId);
  if (lineaQuitada) pmTrackQuitar(lineaQuitada);
  CARRITO = CARRITO.filter(i => i.id !== lineaId);
  const checkoutPanel = document.getElementById('checkout-panel');
  if (CARRITO.length === 0 && checkoutPanel && !checkoutPanel.hidden) {
    cerrarModalCheckout();
  }
  actualizarVistaCarrito();
}

function modificarCantidadLinea(lineaId, cambio) {
  const index = CARRITO.findIndex(i => i.id === lineaId);
  if (index > -1) {
    if (cambio > 0 && CARRITO[index].noDisponible) {
      mostrarAvisoPM('Este producto ya no está disponible.');
      return;
    }
    if (cambio > 0) pmTrackAgregar(CARRITO[index], cambio);
    else if (cambio < 0) pmTrackQuitar(CARRITO[index], Math.min(-cambio, CARRITO[index].cantidad));
    CARRITO[index].cantidad += cambio;
    if (CARRITO[index].cantidad <= 0) {
      CARRITO.splice(index, 1);
    }
  }
  actualizarVistaCarrito();
}

function actualizarVistaCarrito() {
  try { fidelidadActualizarChip(); } catch (e) {}
  if (categoriaActivaIndex >= 0 && cartaActualData && cartaActualData.categorias[categoriaActivaIndex]) {
    renderProductosCategoria(cartaActualData.categorias[categoriaActivaIndex]);
  }
  actualizarBotonFlotanteWhatsapp();

  const checkoutPanel = document.getElementById('checkout-panel');
  if (checkoutPanel && !checkoutPanel.hidden) {
    renderizarListaCheckout();
  }
}

function recalcularPreciosCarrito() {
  if (!CARRITO.length) return;

  const hoy = PM.hoyArgentina();

  CARRITO.forEach((item) => {
    const prod = CARTAS_UNIFICADAS.productos.find(p => p.id === item.productoBaseId);
    item.noDisponible = false;
    item.motivoNoDisponible = '';

    if (!prod) {
      item.noDisponible = true;
      item.motivoNoDisponible = 'Producto eliminado de la carta';
      return;
    }

    if (PM.productoEstaAgotado(prod, hoy)) {
      item.noDisponible = true;
      item.motivoNoDisponible = `${PM.textoAgotado(prod)}. Quitalo para enviar el pedido.`;
    }

    const fueraDeFecha = promoFueraDeFecha(prod);
    if (fueraDeFecha) {
      item.noDisponible = true;
      item.motivoNoDisponible = fueraDeFecha === 'terminada' ? 'La promo terminó' : 'La promo todavía no empezó';
    }

    item.nombre = prod.nombre || item.nombre;
    item.categoriaId = prod.categoria || item.categoriaId;

    let precio = obtenerPrecioProducto(prod, cartaActualSucursalId);

    if (item.variacion) {
      const variaciones = obtenerVariacionesModal(prod);
      const opciones = Array.isArray(variaciones && variaciones.opciones)
        ? variaciones.opciones
        : [];
      const opcionActual = opciones.find(op => op.id === item.variacion.id);

      if (opcionActual) {
        item.variacion = {
          id: opcionActual.id,
          nombre: opcionActual.nombre,
          precio: Number(opcionActual.precio) || 0
        };
        precio += item.variacion.precio;
      } else {
        item.noDisponible = true;
        item.motivoNoDisponible = item.motivoNoDisponible || 'La opción elegida ya no está disponible';
      }
    }

    const adicionalesActuales = Array.isArray(prod.adicionales) ? prod.adicionales : [];
    const adicionalesLista = Array.isArray(item.adicionalesLista) ? item.adicionalesLista : [];
    const adicionalesActualizados = [];

    adicionalesLista.forEach((adicional) => {
      const adicionalActual = adicionalesActuales.find(a => a.id === adicional.id);

      if (!adicionalActual) {
        item.noDisponible = true;
        item.motivoNoDisponible = item.motivoNoDisponible
          || `El adicional "${adicional.nombre || 'elegido'}" ya no está disponible`;
        adicionalesActualizados.push({ ...adicional, noDisponible: true });
        return;
      }

      const actualizado = {
        id: adicionalActual.id,
        nombre: adicionalActual.nombre,
        precio: Number(adicionalActual.precio) || 0
      };
      adicionalesActualizados.push(actualizado);
      precio += actualizado.precio;
    });

    item.adicionalesLista = adicionalesActualizados;
    item.detallesExtras = adicionalesActualizados.map(a => a.nombre);
    item.precio = precio;

    const idsAdicionales = adicionalesActualizados.map(a => a.id).sort().join(',');
    item.claveConfig = `${prod.id}|${item.variacion ? item.variacion.id : 'base'}|${idsAdicionales}`;
  });
}

function actualizarAccesoCarritoGlobal() {
  const boton = document.getElementById('acceso-carrito-global');
  if (!boton) return;

  const visible = cartaPermitePedidos() && !cartaAbierta && CARRITO.length > 0;
  boton.hidden = !visible;
  document.body.classList.toggle('tiene-carrito-global', visible);
  if (!visible) return;

  const totalItems = CARRITO.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = CARRITO.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
  const etiquetaCantidad = `${totalItems} ${totalItems === 1 ? 'producto' : 'productos'}`;
  const importeTotal = calcularTotalesPedido(totalPrecio).total;
  const items = document.getElementById('acceso-carrito-items');
  const total = document.getElementById('acceso-carrito-total');
  if (items) items.textContent = `Ver pedido (${totalItems})`;
  if (total) total.textContent = formatearPrecioAR(importeTotal);
  boton.setAttribute('aria-label', `Ver pedido, ${etiquetaCantidad}, total ${formatearPrecioAR(importeTotal)}`);
  // Siempre que se actualiza (abrir/cerrar carrito, agregar), la píldora vuelve a mostrarse
  mostrarAccesoCarrito();
}

// ===== Píldora del pedido: auto-ocultado al scrollear =====
let accesoScrollYPrev = 0;
let accesoScrollTick = false;
let accesoScrollTimer = null;

function mostrarAccesoCarrito() {
  const boton = document.getElementById('acceso-carrito-global');
  if (boton) boton.classList.remove('acceso-oculto');
}

function pulsoAccesoCarrito() {
  const boton = document.getElementById('acceso-carrito-global');
  if (!boton || boton.hidden) return;
  boton.classList.remove('acceso-pulso');
  void boton.offsetWidth;
  boton.classList.add('acceso-pulso');
}

function procesarScrollAcceso() {
  accesoScrollTick = false;
  const boton = document.getElementById('acceso-carrito-global');
  if (!boton || boton.hidden) return;
  const y = window.scrollY || window.pageYOffset || 0;
  const delta = y - accesoScrollYPrev;
  accesoScrollYPrev = y;
  if (Math.abs(delta) < 6) return;
  if (delta > 0 && y > 80) boton.classList.add('acceso-oculto');
  else mostrarAccesoCarrito();
  clearTimeout(accesoScrollTimer);
  accesoScrollTimer = setTimeout(mostrarAccesoCarrito, 300);
}

window.addEventListener('scroll', () => {
  if (accesoScrollTick) return;
  accesoScrollTick = true;
  requestAnimationFrame(procesarScrollAcceso);
}, { passive: true });

function actualizarBotonFlotanteWhatsapp() {
  actualizarAccesoCarritoGlobal();
  if (!cartaWhatsapp) return;

  const permitePedidos = cartaPermitePedidos();
  if (cartaWhatsappWrap) cartaWhatsappWrap.hidden = !permitePedidos;

  if (!permitePedidos) {
    cartaWhatsapp.onclick = null;
    cartaWhatsapp.removeAttribute('onclick');
    cartaWhatsapp.removeAttribute('role');
    return;
  }

  const totalItems = CARRITO.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = CARRITO.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);

  if (totalItems > 0) {
    cartaWhatsapp.removeAttribute('target');
    cartaWhatsapp.removeAttribute('rel');
    cartaWhatsapp.href = 'javascript:void(0)';
    cartaWhatsapp.removeAttribute('onclick');
    cartaWhatsapp.onclick = abrirModalCheckout;
    cartaWhatsapp.setAttribute('role', 'button');
    cartaWhatsapp.classList.remove('carta-whatsapp--vacio');
    cartaWhatsapp.setAttribute('aria-label', `Ver pedido: ${totalItems} ${totalItems === 1 ? 'ítem' : 'ítems'}, subtotal ${formatearPrecioAR(totalPrecio)}`);
    cartaWhatsapp.innerHTML = `
      <span class="carta-whatsapp-texto"><span aria-hidden="true">🛒</span> VER PEDIDO (${totalItems})</span>
      <span class="carta-whatsapp-monto">${formatearPrecioAR(totalPrecio)}</span>
    `;
    cartaWhatsapp.style.backgroundColor = 'var(--color-rojo)';
  } else {
    cartaWhatsapp.onclick = null;
    cartaWhatsapp.removeAttribute('role');
    if (cartaActualSucursalId) {
      cartaWhatsapp.target = '_blank';
      cartaWhatsapp.rel = 'noopener noreferrer';
      cartaWhatsapp.href = construirLinkWhatsappCarta(cartaActualSucursalId);
      const sucursal = SUCURSALES[cartaActualSucursalId];
      cartaWhatsapp.removeAttribute('onclick');
      cartaWhatsapp.onclick = () => {
        trackearClicCarta('whatsapp_carta', cartaActualSucursalId, sucursal ? sucursal.nombre : '', {});
      };
    }
    cartaWhatsapp.style.backgroundColor = '';
    cartaWhatsapp.classList.add('carta-whatsapp--vacio');
    cartaWhatsapp.setAttribute('aria-label', 'Pedir por WhatsApp');
    cartaWhatsapp.innerHTML = `
      <svg class="icono-whatsapp-carta" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.9 0-2.65-1.03-5.14-2.9-7.01A9.87 9.87 0 0 0 12.04 2Z"/>
      </svg>
      <span>PEDIR POR WHATSAPP</span>
    `;
  }
}

/* ===== MODAL DE ADICIONALES Y VARIACIONES ===== */

function alHacerClicAgregar(productoId) {
  if (!cartaPermitePedidos()) return;
  const prodObj = CARTAS_UNIFICADAS.productos.find(p => p.id === productoId);
  if (!prodObj) return;

  if (PM.productoEstaAgotado(prodObj)) {
    mostrarAvisoPM(`Este producto está ${PM.textoAgotado(prodObj).toLowerCase()}.`);
    return;
  }
  verificarAgotadoAlAbrir(prodObj.id);

  if (productoPermitePersonalizacion(prodObj)) {
    abrirModalPersonalizacion(prodObj);
    return;
  }

  const precioBase = obtenerPrecioProducto(prodObj, cartaActualSucursalId);
  const lineaExistente = CARRITO.find(i =>
    i.productoBaseId === prodObj.id &&
    !i.variacion &&
    (!i.adicionalesLista || i.adicionalesLista.length === 0)
  );

  if (lineaExistente) {
    lineaExistente.cantidad += 1;
  } else {
    CARRITO.push({
      id: `${prodObj.id}_simple_${Date.now()}`,
      claveConfig: `${prodObj.id}|base|`,
      productoBaseId: prodObj.id,
      categoriaId: prodObj.categoria,
      nombre: prodObj.nombre,
      variacion: null,
      precio: precioBase,
      cantidad: 1,
      detallesExtras: [],
      adicionalesLista: []
    });
  }
  pmTrackAgregar({ productoBaseId: prodObj.id, nombre: prodObj.nombre, precio: precioBase, categoriaId: prodObj.categoria }, 1);
  actualizarVistaCarrito();
}

function abrirModalPersonalizacion(prod) {
  pmTrack('select_item', {
    item_list_id: prod.categoria ? String(prod.categoria) : undefined,
    items: [{ item_id: String(prod.id), item_name: String(prod.nombre || ''), item_category: prod.categoria ? String(prod.categoria) : undefined }]
  });
  productoEnPersonalizacion = prod;
  cantidadPersonalizacion = 1;
  opcionesSeleccionadas = { variaciones: null, adicionales: [] };

  const overlay = document.getElementById('modal-adicionales-overlay');
  const panel = document.getElementById('modal-adicionales');
  const titulo = document.getElementById('adicionales-producto-nombre');
  const desc = document.getElementById('adicionales-producto-descripcion');
  const contVariaciones = document.getElementById('adicionales-variaciones-container');
  const contLista = document.getElementById('adicionales-lista-container');
  const cantVal = document.getElementById('adicionales-cantidad-valor');
  const btnMenos = document.getElementById('adicionales-cantidad-menos');

  if (!panel || !overlay) return;

  const soloPan = categoriaRequiereSoloPan(prod);
  const variaciones = obtenerVariacionesModal(prod);

  if (titulo) titulo.textContent = prod.nombre;
  if (desc) {
    desc.textContent = prod.descripcion || '';
    if (productoTieneOferta(prod)) {
      const notaOferta = document.createElement('span');
      notaOferta.className = 'adicionales-oferta-nota';
      const tipoOferta = obtenerTipoOfertaProducto(prod);
      if (tipoOferta) notaOferta.classList.add(`adicionales-oferta-nota-${tipoOferta}`);
      notaOferta.textContent = `${obtenerEtiquetaOferta(prod)} · Antes ${formatearPrecioAR(obtenerPrecioRegularProducto(prod))}`;
      desc.appendChild(notaOferta);
    }
  }
  if (contVariaciones) contVariaciones.innerHTML = '';
  if (contLista) {
    contLista.innerHTML = '';
    contLista.hidden = soloPan;
  }
  if (cantVal) cantVal.textContent = '1';
  if (btnMenos) btnMenos.disabled = true;
  if (variaciones && Array.isArray(variaciones.opciones) && variaciones.opciones.length > 0) {
    const wrap = document.createElement('div');
    wrap.className = 'modal-seccion-opciones';

    const tituloTexto = variaciones.titulo || 'Elegí una opción';
    const esBurger = obtenerCategoriaId(prod) === 'burger';
    let html = `<h4 class="seccion-opciones-titulo">${PM.escaparHtml(tituloTexto)} ${variaciones.obligatorio ? '<span class="requerido">*</span>' : ''}</h4>`;
    html += `<div class="variaciones-grid-horizontal">`;

    variaciones.opciones.forEach((opt) => {
      const nombreOpt = String(opt.nombre || '');
      const nombreMinus = nombreOpt.toLowerCase();
      let medNumero = '';
      if (esBurger || nombreMinus.includes('simple') || nombreMinus.includes('doble') || nombreMinus.includes('triple')) {
        if (nombreMinus.includes('triple')) medNumero = '3x';
        else if (nombreMinus.includes('doble')) medNumero = '2x';
        else medNumero = '1x';
      }

      html += `
        <label class="variacion-card-pill">
          <input type="radio" name="variacion_opcion" value="${PM.escaparHtml(opt.id)}">
          <div class="variacion-pill-content">
            ${medNumero ? `<span class="variacion-badge-medallon">${medNumero}</span>` : ''}
            <span class="variacion-pill-nombre">${PM.escaparHtml(nombreOpt)}</span>
            <span class="variacion-pill-precio">${Number(opt.precio) > 0 ? `+ ${formatearPrecioAR(opt.precio)}` : 'Incluido'}</span>
          </div>
        </label>
      `;
    });
    html += `</div>`;
    wrap.innerHTML = html;

    wrap.querySelectorAll('input[name="variacion_opcion"]').forEach((input) => {
      input.addEventListener('change', () => seleccionarVariacion(input.value));
    });

    contVariaciones.appendChild(wrap);
  }

  if (!soloPan && prod.adicionales && Array.isArray(prod.adicionales) && prod.adicionales.length > 0) {
    const wrap = document.createElement('div');
    wrap.className = 'modal-seccion-opciones';
    let html = `<h4 class="seccion-opciones-titulo">Adicionales <span class="seccion-opciones-opcional">opcionales</span></h4>`;
    html += `<div class="opciones-lista">`;

    prod.adicionales.forEach(add => {
      const icono = obtenerIconoExtra(add.nombre);
      html += `
        <label class="opcion-card opcion-card-checkbox">
          <input type="checkbox" value="${PM.escaparHtml(add.id)}">
          <span class="opcion-check-indicator" aria-hidden="true"></span>
          <div class="opcion-card-content">
            <span class="opcion-nombre"><span class="opcion-micro-icono" aria-hidden="true">${icono}</span> ${PM.escaparHtml(add.nombre)}</span>
            <span class="opcion-precio">+ ${formatearPrecioAR(add.precio)}</span>
          </div>
        </label>
      `;
    });
    html += `</div>`;
    wrap.innerHTML = html;

    wrap.querySelectorAll('input[type="checkbox"]').forEach((input) => {
      input.addEventListener('change', () => toggleAdicional(input.value));
    });

    contLista.appendChild(wrap);
  }

  const panelBody = panel.querySelector('.adicionales-body');
  if (panelBody) panelBody.scrollTop = 0;

  actualizarPrecioModalPersonalizacion();

  overlay.hidden = false;
  panel.hidden = false;
  requestAnimationFrame(() => {
    overlay.classList.add('visible');
    panel.classList.add('abierto');
    try { panel.focus({ preventScroll: true }); } catch (e) {}
  });
}

function seleccionarVariacion(variacionId) {
  if (!productoEnPersonalizacion) return;
  const variaciones = obtenerVariacionesModal(productoEnPersonalizacion);
  if (!variaciones || !Array.isArray(variaciones.opciones)) return;
  const opt = variaciones.opciones.find(o => o.id === variacionId);
  if (opt) {
    opcionesSeleccionadas.variaciones = opt;
    actualizarPrecioModalPersonalizacion();
  }
}

function toggleAdicional(adicionalId) {
  if (!productoEnPersonalizacion || categoriaRequiereSoloPan(productoEnPersonalizacion)) return;
  const add = productoEnPersonalizacion.adicionales.find(a => a.id === adicionalId);
  if (!add) return;

  const idx = opcionesSeleccionadas.adicionales.findIndex(a => a.id === adicionalId);
  if (idx > -1) {
    opcionesSeleccionadas.adicionales.splice(idx, 1);
  } else {
    opcionesSeleccionadas.adicionales.push(add);
  }
  actualizarPrecioModalPersonalizacion();
}

function actualizarPrecioModalPersonalizacion() {
  if (!productoEnPersonalizacion) return;

  let precioUnitario = obtenerPrecioProducto(productoEnPersonalizacion, cartaActualSucursalId);

  if (opcionesSeleccionadas.variaciones) {
    precioUnitario += (opcionesSeleccionadas.variaciones.precio || 0);
  }

  const extraToppings = opcionesSeleccionadas.adicionales.reduce((acc, item) => acc + item.precio, 0);
  const unitarioFinal = precioUnitario + extraToppings;
  const totalConCantidad = unitarioFinal * cantidadPersonalizacion;

  const btnConfirmar = document.getElementById('btn-confirmar-adicionales');

  const variaciones = obtenerVariacionesModal(productoEnPersonalizacion);
  const esObligatorio = !!(variaciones && variaciones.obligatorio);
  const tieneSeleccion = !!opcionesSeleccionadas.variaciones;

  if (esObligatorio && !tieneSeleccion) {
    if (btnConfirmar) {
      btnConfirmar.disabled = true;
      btnConfirmar.textContent = textoFaltaElegir(variaciones);
    }
  } else {
    if (btnConfirmar) {
      btnConfirmar.disabled = false;
      btnConfirmar.textContent = `AGREGAR ${cantidadPersonalizacion} AL PEDIDO — ${formatearPrecioAR(totalConCantidad)}`;
    }
  }
}

// El botón deshabilitado dice qué falta: "Falta elegir: como la deseas" / "Elegí el tipo de pan".
function textoFaltaElegir(variaciones) {
  const titulo = String((variaciones && variaciones.titulo) || 'una opción').replace(/[¿?:]/g, '').trim();
  return /^eleg/i.test(titulo) ? titulo : `Falta elegir: ${titulo}`;
}

document.getElementById('adicionales-cantidad-mas')?.addEventListener('click', () => {
  cantidadPersonalizacion++;
  const valorEl = document.getElementById('adicionales-cantidad-valor');
  if (valorEl) valorEl.textContent = String(cantidadPersonalizacion);
  const menosEl = document.getElementById('adicionales-cantidad-menos');
  if (menosEl) menosEl.disabled = false;
  actualizarPrecioModalPersonalizacion();
});

document.getElementById('adicionales-cantidad-menos')?.addEventListener('click', () => {
  if (cantidadPersonalizacion > 1) {
    cantidadPersonalizacion--;
    const valorEl = document.getElementById('adicionales-cantidad-valor');
    if (valorEl) valorEl.textContent = String(cantidadPersonalizacion);
    if (cantidadPersonalizacion === 1) {
      const menosEl = document.getElementById('adicionales-cantidad-menos');
      if (menosEl) menosEl.disabled = true;
    }
    actualizarPrecioModalPersonalizacion();
  }
});

document.getElementById('btn-confirmar-adicionales')?.addEventListener('click', () => {
  if (!productoEnPersonalizacion) return;

  const variacion = opcionesSeleccionadas.variaciones;
  const soloPan = categoriaRequiereSoloPan(productoEnPersonalizacion);
  const adicionales = soloPan ? [] : [...opcionesSeleccionadas.adicionales];
  const variaciones = obtenerVariacionesModal(productoEnPersonalizacion);
  const requiereVariacion = !!(variaciones && variaciones.obligatorio);

  if (requiereVariacion && !variacion) return;

  // La carta pudo refrescarse con el modal abierto.
  const vigente = CARTAS_UNIFICADAS.productos.find(p => p.id === productoEnPersonalizacion.id);
  if (vigente && PM.productoEstaAgotado(vigente)) {
    cerrarModalPersonalizacion();
    mostrarAvisoPM(`"${vigente.nombre}": ${PM.textoAgotado(vigente).toLowerCase()}.`);
    return;
  }

  let precioUnitario = obtenerPrecioProducto(productoEnPersonalizacion, cartaActualSucursalId);
  if (variacion) precioUnitario += Number(variacion.precio) || 0;
  precioUnitario += adicionales.reduce((acc, item) => acc + (Number(item.precio) || 0), 0);

  const idsAdicionales = adicionales.map(a => a.id).sort().join(',');
  const claveConfig = `${productoEnPersonalizacion.id}|${variacion ? variacion.id : 'base'}|${idsAdicionales}`;
  const lineaExistente = CARRITO.find(i => i.claveConfig === claveConfig);

  if (lineaExistente) {
    lineaExistente.cantidad += cantidadPersonalizacion;
  } else {
    CARRITO.push({
      id: `linea_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      claveConfig: claveConfig,
      productoBaseId: productoEnPersonalizacion.id,
      categoriaId: productoEnPersonalizacion.categoria,
      nombre: productoEnPersonalizacion.nombre,
      variacion: variacion ? { id: variacion.id, nombre: variacion.nombre, precio: Number(variacion.precio) || 0 } : null,
      precio: precioUnitario,
      cantidad: cantidadPersonalizacion,
      detallesExtras: adicionales.map(a => a.nombre),
      adicionalesLista: adicionales
    });
  }

  pmTrackAgregar({
    productoBaseId: productoEnPersonalizacion.id,
    nombre: productoEnPersonalizacion.nombre,
    precio: precioUnitario,
    categoriaId: productoEnPersonalizacion.categoria,
    variacion: variacion ? { nombre: variacion.nombre } : null
  }, cantidadPersonalizacion);
  cerrarModalPersonalizacion();
  actualizarVistaCarrito();
});

function cerrarModalPersonalizacion() {
  const overlay = document.getElementById('modal-adicionales-overlay');
  const panel = document.getElementById('modal-adicionales');
  if (panel && overlay) {
    panel.classList.remove('abierto');
    overlay.classList.remove('visible');
    setTimeout(() => {
      overlay.hidden = true;
      panel.hidden = true;
    }, 200);
  }
}

document.getElementById('adicionales-cerrar')?.addEventListener('click', cerrarModalPersonalizacion);
document.getElementById('modal-adicionales-overlay')?.addEventListener('click', cerrarModalPersonalizacion);

/* ===== RENDERIZADO DE PRODUCTOS EN CARTA ===== */

function crearSelectorCantidadMini(linea) {
  const wrap = document.createElement('div');
  wrap.className = 'mini-selector-cantidad';
  wrap.setAttribute('role', 'group');
  wrap.setAttribute('aria-label', `Cantidad de ${linea.nombre}`);

  const btnMenos = document.createElement('button');
  btnMenos.type = 'button';
  btnMenos.className = 'mini-cantidad-btn';
  btnMenos.textContent = '−';
  btnMenos.setAttribute('aria-label', 'Restar una unidad');
  btnMenos.disabled = linea.cantidad <= 1;
  btnMenos.addEventListener('click', () => {
    if (linea.cantidad <= 1) return;
    modificarCantidadLinea(linea.id, -1);
  });

  const valor = document.createElement('span');
  valor.className = 'mini-cantidad-valor';
  valor.textContent = String(linea.cantidad);
  valor.setAttribute('aria-live', 'polite');

  const btnMas = document.createElement('button');
  btnMas.type = 'button';
  btnMas.className = 'mini-cantidad-btn';
  btnMas.textContent = '+';
  btnMas.setAttribute('aria-label', 'Sumar una unidad');
  btnMas.disabled = linea.noDisponible === true;
  btnMas.addEventListener('click', () => modificarCantidadLinea(linea.id, 1));

  wrap.append(btnMenos, valor, btnMas);
  return wrap;
}

function crearBotonEliminarLinea(linea, clase = 'btn-eliminar-linea') {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = clase;
  btn.innerHTML = ICONO_TACHO;
  btn.setAttribute('aria-label', `Eliminar ${linea.nombre} del pedido`);
  btn.title = 'Eliminar del pedido';
  btn.addEventListener('click', () => eliminarLineaDelCarrito(linea.id));
  return btn;
}

// rotulo (opcional): en tarjetas con selector Entera/Media, todas las filas llevan rótulo y comparten estructura.
function crearLineaCarrito(linea, rotulo) {
  const wrap = document.createElement('div');
  wrap.className = 'linea-config-carrito';
  if (linea.noDisponible) wrap.classList.add('linea-config-no-disponible');
  wrap.dataset.lineaId = linea.id;

  const especificaciones = obtenerEspecificacionesLinea(linea);
  if (rotulo) {
    wrap.classList.add('linea-config-con-rotulo');
    const info = document.createElement('div');
    info.className = 'linea-config-info';
    const textoRotulo = document.createElement('span');
    textoRotulo.className = 'linea-config-rotulo';
    textoRotulo.textContent = rotulo;
    info.appendChild(textoRotulo);
    wrap.appendChild(info);
  } else if (especificaciones.length > 0) {
    const info = document.createElement('div');
    info.className = 'linea-config-info';

    const specs = document.createElement('span');
    specs.className = 'linea-config-specs';
    specs.textContent = especificaciones.join(' · ');
    info.appendChild(specs);

    wrap.appendChild(info);
  } else {
    wrap.classList.add('linea-config-directa');
  }

  const acciones = document.createElement('div');
  acciones.className = 'linea-config-acciones';
  acciones.append(crearSelectorCantidadMini(linea), crearBotonEliminarLinea(linea));

  wrap.appendChild(acciones);
  return wrap;
}

/* ===== Media pizza: opción "Entera | Media" dentro de la tarjeta de la entera ===== */

// Opción elegida por tarjeta (id de la entera -> 'entera' | 'media'). Solo vive en memoria.
const SELECCION_MEDIA = {};

// Media de una entera disponible en la sucursal actual (producto con media_de = id de la entera).
function obtenerMediaDeProducto(prod) {
  if (!prod || !CARTAS_UNIFICADAS || !Array.isArray(CARTAS_UNIFICADAS.productos)) return null;
  return CARTAS_UNIFICADAS.productos.find(p =>
    p && p.media_de === prod.id &&
    Array.isArray(p.sucursales) && p.sucursales.includes(cartaActualSucursalId)
  ) || null;
}

// La tarjeta es "agotada" solo si la entera y su media (si existe) están agotadas.
function tarjetaProductoAgotada(prod) {
  if (!PM.productoEstaAgotado(prod)) return false;
  const media = obtenerMediaDeProducto(prod);
  return !media || PM.productoEstaAgotado(media);
}

// URLs de fotos de productos ya descargadas en esta visita (sin brillo ni fundido al redibujar).
const FOTOS_PRODUCTO_LISTAS = new Set();

// Pantalla de modalidad: mientras el cliente elige, ya se van bajando las fotos de las categorías
// (son fondos CSS, así que quedan en la caché del navegador para cuando se dibuje la lista).
const FOTOS_CATEGORIAS_PRECARGADAS = new Map();
function precargarFotosCategorias(sucursalId, categorias) {
  if (FOTOS_CATEGORIAS_PRECARGADAS.has(sucursalId)) return;
  const conexion = navigator.connection;
  if (conexion && (conexion.saveData || /(^|-)2g$/.test(conexion.effectiveType || ''))) return; // ahorro de datos
  const imagenes = (categorias || []).map((cat) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = getFondoCategoria(cat);
    return img;
  });
  FOTOS_CATEGORIAS_PRECARGADAS.set(sucursalId, imagenes); // se guardan para que no las descarte el recolector
}

function renderProductosCategoria(categoria) {
  if (!cartaProductosLista) return;
  cartaProductosLista.innerHTML = '';

  if (cartaTituloCategoriaActiva) {
    cartaTituloCategoriaActiva.textContent = categoria.nombre || '';
  }

  // Agotados (globales o por sucursal) al final; Array.sort es estable y el resto conserva su orden.
  const productos = [...(categoria.productos || [])]
    .sort((a, b) => Number(tarjetaProductoAgotada(a)) - Number(tarjetaProductoAgotada(b)));
  const sucursalId = cartaActualSucursalId;

  // view_item_list: una vez por sucursal y categoría por visita (esta función también redibuja al cambiar el carrito)
  pmTrackUnaVez(`view_item_list|${sucursalId}|${categoria.id || categoria.nombre}`, 'view_item_list', {
    item_list_id: String(categoria.id || categoria.nombre || ''),
    item_list_name: String(categoria.nombre || '')
  });

  let posicionFoto = 0; // las primeras fotos visibles bajan con prioridad
  productos.forEach(prodEntera => {
    // Con media: el producto "activo" (el que se muestra, cuesta y se agrega) depende del selector.
    const media = obtenerMediaDeProducto(prodEntera);
    const enteraAgotada = PM.productoEstaAgotado(prodEntera);
    const mediaAgotada = media ? PM.productoEstaAgotado(media) : true;
    let eleccion = SELECCION_MEDIA[prodEntera.id] === 'media' ? 'media' : 'entera';
    if (eleccion === 'media' && (!media || mediaAgotada)) eleccion = 'entera';
    if (eleccion === 'entera' && enteraAgotada && media && !mediaAgotada) eleccion = 'media';
    const prod = eleccion === 'media' ? media : prodEntera;

    const esOferta = productoTieneOferta(prod);
    const tipoOferta = obtenerTipoOfertaVisual(prod);
    const agotado = PM.productoEstaAgotado(prod);
    const card = document.createElement('article');
    card.className = 'carta-producto-card-nuevo';
    if (esOferta) {
      card.classList.add('carta-producto-en-oferta');
      if (tipoOferta) card.classList.add(`carta-oferta-${tipoOferta}`);
    }
    if (agotado) card.classList.add('carta-producto-agotado');
    if (media) card.classList.add('carta-producto-con-media');

    const fotoWrap = document.createElement('div');
    fotoWrap.className = 'carta-producto-foto-wrap-nuevo';
    const img = document.createElement('img');
    img.className = 'carta-producto-foto-nuevo';
    img.width = 110;
    img.height = 110;
    img.alt = prodEntera.nombre || 'Producto';
    img.decoding = 'async';
    // Las 4 primeras (las que se ven al abrir la categoría) bajan ya y las 3 primeras con prioridad alta; el resto, lazy.
    const prioritaria = posicionFoto < 4;
    img.loading = prioritaria ? 'eager' : 'lazy';
    img.fetchPriority = posicionFoto < 3 ? 'high' : (prioritaria ? 'auto' : 'low');
    posicionFoto++;
    const rutaFoto = obtenerRutaImagenProducto(prodEntera);
    // Mientras baja: marco oscuro con brillo suave; al terminar (y decodificar) la foto aparece con un fundido.
    // Las que ya se bajaron antes (u otra vez en el redibujado del carrito) se ven al instante.
    const mostrarFoto = () => { FOTOS_PRODUCTO_LISTAS.add(img.currentSrc || img.src); fotoWrap.classList.remove('foto-cargando'); };
    if (!FOTOS_PRODUCTO_LISTAS.has(new URL(rutaFoto, document.baseURI).href)) fotoWrap.classList.add('foto-cargando');
    img.addEventListener('load', () => {
      if (typeof img.decode === 'function') img.decode().then(mostrarFoto, mostrarFoto);
      else mostrarFoto();
    });
    img.addEventListener('error', () => {
      if (img.dataset.fallback === '1') { fotoWrap.classList.remove('foto-cargando'); return; }
      img.dataset.fallback = '1';
      img.src = 'assets/logo.webp';
      img.classList.add('placeholder-logo');
    });
    img.src = rutaFoto;
    if (img.complete && img.naturalWidth > 0) mostrarFoto(); // ya estaba en la memoria del navegador
    fotoWrap.appendChild(img);

    const info = document.createElement('div');
    info.className = 'carta-producto-info-nuevo';
    const nombre = document.createElement('div');
    nombre.className = 'carta-producto-nombre-nuevo';
    nombre.textContent = prodEntera.nombre;
    const desc = document.createElement('div');
    desc.className = 'carta-producto-desc-nuevo';
    desc.textContent = prodEntera.descripcion || '';
    info.appendChild(nombre);
    info.appendChild(desc);

    const precioYAcciones = document.createElement('div');
    precioYAcciones.className = 'carta-producto-precio-y-acciones';

    // Selector "Entera | Media" (solo si la entera tiene media en esta sucursal).
    if (media) {
      const selector = document.createElement('div');
      selector.className = 'carta-media-selector';
      selector.setAttribute('role', 'group');
      selector.setAttribute('aria-label', `Tamaño de ${prodEntera.nombre}`);
      [
        { clave: 'entera', etiqueta: 'Entera', opcion: prodEntera, sinStock: enteraAgotada },
        { clave: 'media', etiqueta: 'Media', opcion: media, sinStock: mediaAgotada }
      ].forEach(({ clave, etiqueta, opcion, sinStock }) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'carta-media-opcion';
        const activa = clave === eleccion;
        if (activa) btn.classList.add('carta-media-opcion--activa');
        btn.setAttribute('aria-pressed', activa ? 'true' : 'false');
        const textoEtiqueta = document.createElement('span');
        textoEtiqueta.className = 'carta-media-opcion-nombre';
        textoEtiqueta.textContent = etiqueta;
        const textoPrecio = document.createElement('span');
        textoPrecio.className = 'carta-media-opcion-precio';
        textoPrecio.textContent = sinStock ? (opcion.agotado_por_hoy ? 'Agotada hoy' : 'Agotada') : formatearPrecioAR(obtenerPrecioProducto(opcion, sucursalId));
        btn.append(textoEtiqueta, textoPrecio);
        if (sinStock) {
          btn.disabled = true;
        } else {
          btn.addEventListener('click', () => {
            SELECCION_MEDIA[prodEntera.id] = clave;
            renderProductosCategoria(categoria);
          });
        }
        selector.appendChild(btn);
      });
      precioYAcciones.appendChild(selector);
    }

    const precioVal = obtenerPrecioProducto(prod, sucursalId);
    const precio = document.createElement('div');
    precio.className = 'carta-producto-precio-nuevo';

    if (esOferta) {
      const bloquePrecio = document.createElement('div');
      bloquePrecio.className = 'carta-producto-bloque-precio';

      const precioAnterior = document.createElement('span');
      precioAnterior.className = 'carta-producto-precio-anterior';
      precioAnterior.textContent = formatearPrecioAR(obtenerPrecioRegularProducto(prod));
      precioAnterior.setAttribute('aria-label', 'Precio anterior');

      precio.classList.add('carta-producto-precio-oferta');
      precio.textContent = formatearPrecioAR(precioVal);
      precio.setAttribute('aria-label', 'Precio de oferta');

      const etiquetaAhora = document.createElement('span');
      etiquetaAhora.className = 'carta-oferta-ahora';
      etiquetaAhora.textContent = 'PRECIO OFERTA';

      const filaPrecios = document.createElement('div');
      filaPrecios.className = 'carta-oferta-precios';
      filaPrecios.append(precioAnterior, precio);

      bloquePrecio.append(etiquetaAhora, filaPrecios);
      precioYAcciones.appendChild(bloquePrecio);
    } else {
      precio.textContent = formatearPrecioAR(precioVal);
      precioYAcciones.appendChild(precio);
    }

    if (!esCartaSoloLectura()) {
      // Líneas de la entera y de su media: se muestran juntas en la tarjeta de la entera.
      // Orden fijo: Entera arriba, Media abajo. Con media, cada fila lleva su rótulo.
      const lineasEnCarrito = [
        ...obtenerItemsDeProductoEnCarrito(prodEntera.id).map(l => ({ linea: l, rotulo: media ? 'Entera' : '' })),
        ...(media ? obtenerItemsDeProductoEnCarrito(media.id).map(l => ({ linea: l, rotulo: 'Media' })) : [])
      ];
      const cantidadTotal = obtenerCantidadTotalEnCarrito(prod.id);
      const contenedorControles = document.createElement('div');
      contenedorControles.className = 'carta-producto-controles';

      if (lineasEnCarrito.length > 0) {
        const lineasWrap = document.createElement('div');
        lineasWrap.className = 'lineas-desglosadas-wrap';
        lineasWrap.classList.add('carta-producto-lineas-carrito');

        lineasEnCarrito.forEach(({ linea, rotulo }) => {
          lineasWrap.appendChild(crearLineaCarrito(linea, rotulo));
        });

        if (productoPermitePersonalizacion(prod) && !agotado) {
          const btnOtra = document.createElement('button');
          btnOtra.type = 'button';
          btnOtra.className = 'btn-otra-combinacion';
          btnOtra.textContent = '+ Otra combinación';
          btnOtra.addEventListener('click', () => alHacerClicAgregar(prod.id));
          lineasWrap.appendChild(btnOtra);
        }

        contenedorControles.appendChild(lineasWrap);
      }

      // Agregar: solo si la opción elegida todavía no está en el carrito (si ya está, se usan sus +/-).
      if (cantidadTotal === 0) {
        const btnAgregar = document.createElement('button');
        btnAgregar.type = 'button';
        btnAgregar.className = 'btn-agregar-prod';
        if (agotado) {
          btnAgregar.disabled = true;
          btnAgregar.classList.add('btn-agregar-agotado');
          btnAgregar.textContent = PM.textoAgotado(prod);
        } else {
          btnAgregar.textContent = '+ Agregar';
          btnAgregar.addEventListener('click', () => { alHacerClicAgregar(prod.id); mostrarAccesoCarrito(); pulsoAccesoCarrito(); });
        }
        contenedorControles.appendChild(btnAgregar);
      }

      precioYAcciones.appendChild(contenedorControles);
    }

    card.appendChild(fotoWrap);
    card.appendChild(info);
    card.appendChild(precioYAcciones);

    if (esOferta) {
      const badgeOferta = document.createElement('span');
      badgeOferta.className = 'carta-oferta-badge';
      if (tipoOferta) badgeOferta.classList.add(`carta-oferta-badge-${tipoOferta}`);
      badgeOferta.textContent = obtenerEtiquetaOferta(prod);
      badgeOferta.setAttribute('aria-label', obtenerEtiquetaOferta(prod));
      card.appendChild(badgeOferta);
    }

    if (agotado) {
      const badgeAgotado = document.createElement('span');
      badgeAgotado.className = 'carta-producto-agotado-badge';
      badgeAgotado.textContent = PM.textoAgotado(prod).toUpperCase();
      card.appendChild(badgeAgotado);
    }

    cartaProductosLista.appendChild(card);
  });
}

/* ===== CHECKOUT Y DIRECCIÓN GPS (PEDIX EN ARGENTINA) ===== */

function abrirModalCheckout() {
  if (!cartaPermitePedidos() || CARRITO.length === 0) return;

  const overlay = document.getElementById('checkout-overlay');
  const panel = document.getElementById('checkout-panel');
  if (!overlay || !panel) return;

  // El cupón y el premio se conservan entre cierres; si el carrito cambió, se descartan.
  if (carritoAlCerrarCheckout !== null && carritoAlCerrarCheckout !== firmaCarrito()) {
    try { fidelidadResetCheckout(); } catch (e) {}
    quitarCuponAplicado();
    mostrarEstadoCupon('');
  }
  carritoAlCerrarCheckout = null;

  sincronizarCheckoutConModalidad();
  actualizarEtiquetasPago();
  actualizarAvisoPrivacidad();
  recalcularPreciosCarrito();
  renderizarListaCheckout();
  refrescarCartaActual(); // agotados al día: si cambió algo, redibuja el pedido
  programarCotizacionEnvio();
  precargarMapaCheckout();
  refrescarDescuentosPagoCheckout();
  try { fidelidadProgramarConsultaPremios(); } catch (e) {}
  actualizarVistaEstadoCarta();
  cargarProgramarMaxDias();

  pmModalidadElegida = pmModalidadActiva();
  pmTrack('view_cart', { currency: 'ARS', value: pmSubtotalCarritoGA(), items: pmItemsCarritoGA() });
  pmTrackAvisoCerrado('checkout');
  try { cartelCuponAlAbrirCheckout(); } catch (e) {}

  overlay.hidden = false;
  panel.hidden = false;
  requestAnimationFrame(() => {
    overlay.classList.add('visible');
    panel.classList.add('abierto');
    try { panel.focus({ preventScroll: true }); } catch (e) {}
    // Dirección ya elegida pero sin mini mapa (se cerró mientras cargaba).
    if (direccionSeleccionadaObjeto && !miniMapaLeaflet) {
      inicializarMiniMapa(direccionSeleccionadaObjeto.lat, direccionSeleccionadaObjeto.lng);
    }
  });
}

let carritoAlCerrarCheckout = null;

function firmaCarrito() {
  return `${cartaActualSucursalId}|` + CARRITO.map((i) => `${i.claveConfig || i.id}x${i.cantidad}`).sort().join(';');
}

function cerrarModalCheckout() {
  const overlay = document.getElementById('checkout-overlay');
  const panel = document.getElementById('checkout-panel');
  if (panel && overlay) {
    panel.classList.remove('abierto');
    overlay.classList.remove('visible');
    setTimeout(() => {
      overlay.hidden = true;
      panel.hidden = true;
    }, 200);
  }
  if (panel && !panel.hidden) carritoAlCerrarCheckout = firmaCarrito();
}

document.getElementById('checkout-cerrar')?.addEventListener('click', (e) => {
  e.preventDefault();
  e.stopPropagation();
  cerrarModalCheckout();
});

document.getElementById('checkout-overlay')?.addEventListener('click', cerrarModalCheckout);

function obtenerWhatsappSucursalActual() {
  const sucursal = SUCURSALES[cartaActualSucursalId];
  if (!sucursal) return '';
  return String((sucursal.botones && sucursal.botones.whatsapp) || sucursal.whatsapp || '').replace(/\D/g, '');
}

function actualizarAvisoPrivacidad() {
  const span = document.getElementById('checkout-privacidad-wa');
  if (!span) return;
  const numero = obtenerWhatsappSucursalActual();
  span.textContent = numero
    ? `escribiéndonos por WhatsApp al ${PM.formatearTelefonoAR(numero)}`
    : 'escribiéndonos por WhatsApp';
}

let tiempoEstimadoPromesa = null;

function obtenerTiempoEstimadoEntrega() {
  if (tiempoEstimadoPromesa) return tiempoEstimadoPromesa;

  tiempoEstimadoPromesa = (async () => {
    try {
      await cargarConfigNube();
      const clienteNube = obtenerClienteNube();
      if (!clienteNube) return null;
      const { data, error } = await conTiempoLimite(
        clienteNube
          .from('config_negocio')
          .select('valor')
          .eq('clave', 'tiempo_estimado_entrega')
          .maybeSingle(),
        6000
      );
      if (error) return null;
      const minutos = Number(data && data.valor);
      return Number.isFinite(minutos) && minutos > 0 ? Math.round(minutos) : null;
    } catch (error) {
      return null;
    }
  })();

  return tiempoEstimadoPromesa;
}

let pedidoRecibidoOrigenFoco = null;

function elementoEnfocableVisible(elemento) {
  return !!(elemento && elemento.isConnected && elemento.getClientRects().length);
}

function cerrarPedidoRecibido() {
  const overlay = document.getElementById('pedido-recibido-overlay');
  const panel = document.getElementById('pedido-recibido');
  if (!overlay || !panel) return;
  const origen = pedidoRecibidoOrigenFoco;
  pedidoRecibidoOrigenFoco = null;
  panel.classList.remove('abierto');
  overlay.classList.remove('visible');
  setTimeout(() => {
    overlay.hidden = true;
    panel.hidden = true;
    if (elementoEnfocableVisible(origen)) {
      try { origen.focus({ preventScroll: true }); } catch (error) {}
    } else if (elementoEnfocableVisible(cartaPanel)) {
      try { cartaPanel.focus({ preventScroll: true }); } catch (error) {}
    }
  }, 200);
}

function mostrarPedidoRecibido({ pedido, esFallback, total, modalidad, premioTexto, programadoPara, linkWhatsapp }) {
  const overlay = document.getElementById('pedido-recibido-overlay');
  const panel = document.getElementById('pedido-recibido');
  if (!overlay || !panel) return;

  pedidoRecibidoOrigenFoco = document.activeElement instanceof HTMLElement
    ? document.activeElement
    : null;

  const titulo = document.getElementById('pedido-recibido-titulo');
  const icono = document.getElementById('pedido-recibido-icono');
  const numero = document.getElementById('pedido-recibido-numero');
  const totalEl = document.getElementById('pedido-recibido-total');
  const modalidadEl = document.getElementById('pedido-recibido-modalidad');
  const aviso = document.getElementById('pedido-recibido-aviso');
  const filaTiempo = document.getElementById('pedido-recibido-tiempo-fila');
  const tiempoEl = document.getElementById('pedido-recibido-tiempo');

  const numeroOrden = pedido && pedido.numero_orden ? String(pedido.numero_orden) : '';

  // El pedido todavía no llegó al local hasta que el cliente toca Enviar en WhatsApp: sin ✓ ni "recibido".
  if (titulo) titulo.textContent = '¡Casi listo! Falta un paso';
  if (icono) {
    icono.classList.add('es-aviso');
    icono.textContent = '!';
  }
  if (numero) {
    numero.hidden = esFallback || !numeroOrden;
    numero.textContent = !esFallback && numeroOrden ? numeroOrden : '';
  }
  if (totalEl) totalEl.textContent = formatearPrecioAR(Number(total) || 0);
  if (modalidadEl) modalidadEl.textContent = modalidad || '-';
  if (aviso) {
    aviso.textContent = esFallback
      ? 'Tu pedido todavía no quedó registrado. Tocá Enviar en WhatsApp para que nos llegue.'
      : (programadoPara
        ? `Tu pedido quedó guardado y programado para el ${diaMesAR(programadoPara)} a las ${horaAR(programadoPara)}. Tocá Enviar en WhatsApp para que lo confirmemos.`
        : 'Tu pedido quedó guardado. Tocá Enviar en WhatsApp para que lo preparemos.');
  }
  // Toque directo del cliente sobre un enlace: el navegador no lo bloquea como una ventana emergente.
  const reabrir = document.getElementById('pedido-recibido-reabrir');
  if (reabrir) {
    const hayLink = typeof linkWhatsapp === 'string' && linkWhatsapp.indexOf('https://wa.me/') === 0;
    if (hayLink) reabrir.setAttribute('href', linkWhatsapp);
    else reabrir.removeAttribute('href');
    reabrir.hidden = !hayLink;
  }
  if (filaTiempo) filaTiempo.hidden = true;
  if (tiempoEl) tiempoEl.textContent = '';
  const premioEl = document.getElementById('pedido-recibido-premio');
  if (premioEl) {
    premioEl.textContent = premioTexto ? `Premio aplicado: ${premioTexto}` : '';
    premioEl.hidden = !premioTexto;
  }

  overlay.hidden = false;
  panel.hidden = false;
  requestAnimationFrame(() => {
    overlay.classList.add('visible');
    panel.classList.add('abierto');
    try { panel.focus({ preventScroll: true }); } catch (error) {}
  });

  if (!esFallback && !programadoPara) {
    obtenerTiempoEstimadoEntrega().then((minutos) => {
      if (!minutos || !filaTiempo || !tiempoEl) return;
      if (panel.hidden) return;
      tiempoEl.textContent = `${minutos} ${minutos === 1 ? 'minuto' : 'minutos'}`;
      filaTiempo.hidden = false;
    }).catch(() => {});
  }
}

document.getElementById('pedido-recibido-cerrar')?.addEventListener('click', () => {
  cerrarPedidoRecibido();
  cerrarModalCheckout();
});

// Esta pantalla solo se cierra con "Volver a la carta": ni la X, ni tocar afuera, ni Escape.

function actualizarEtiquetasPago() {
  document.querySelectorAll('[data-tipo-pago]').forEach(btn => {
    const tipo = btn.dataset.tipoPago;
    const pago = obtenerConfigPago(tipo);
    const porcentaje = normalizarDescuentoPago(pago.descuentoPorcentaje);
    const etiquetaPrincipal = btn.querySelector('.pago-opcion-principal');
    const etiquetaDescuento = btn.querySelector('[data-descuento-pago]');
    if (etiquetaPrincipal) {
      etiquetaPrincipal.textContent = [pago.emoji, pago.etiqueta || tipo].filter(Boolean).join(' ');
    }
    if (etiquetaDescuento) {
      etiquetaDescuento.textContent = porcentaje > 0 ? `${porcentaje}% OFF` : 'Sin descuento';
    }
    btn.setAttribute('aria-pressed', btn.classList.contains('activa') ? 'true' : 'false');
    btn.setAttribute('aria-label', `${pago.etiqueta || tipo}: ${porcentaje > 0 ? `${porcentaje}% de descuento` : 'sin descuento'}`);
  });

  const nota = document.getElementById('checkout-pago-condicion');
  if (!nota) return;
  const descuentosActivos = Object.keys(CONFIG_APP.pagos)
    .map(tipo => ({
      nombre: obtenerConfigPago(tipo).etiqueta || tipo,
      porcentaje: obtenerPorcentajeDescuentoPago(tipo)
    }))
    .filter(item => item.porcentaje > 0);

  nota.textContent = descuentosActivos.length > 0
    ? `Descuentos vigentes (solo productos, no el envío): ${descuentosActivos.map(item => `${item.nombre} ${item.porcentaje}%`).join(' · ')}.`
    : 'Sin descuentos activos por medio de pago.';
}

function refrescarDescuentosPagoCheckout() {
  cargarDescuentosPagoNube().then((descuentos) => {
    if (!descuentos || !aplicarDescuentosPagoConfig(descuentos)) return;
    actualizarEtiquetasPago();
    const panel = document.getElementById('checkout-panel');
    if (panel && !panel.hidden) {
      recalcularPreciosCarrito();
      renderizarListaCheckout();
    }
  }).catch(() => {});
}

function checkoutEsDelivery() {
  const activo = document.querySelector('[data-tipo-entrega].activa');
  return !activo || activo.dataset.tipoEntrega === 'delivery';
}

function tieneDireccionConfirmada() {
  if (!direccionSeleccionadaObjeto) return false;
  return Number.isFinite(Number(direccionSeleccionadaObjeto.lat))
    && Number.isFinite(Number(direccionSeleccionadaObjeto.lng));
}

function obtenerSubtotalCarrito() {
  return CARRITO.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
}

function obtenerCostoEnvioMostrado() {
  if (!checkoutEsDelivery() || !tieneDireccionConfirmada() || !envioCotizado) return 0;
  return Math.max(0, Number(envioCotizado.costo_envio) || 0);
}

// Desde dónde mide el envío el servidor (medido_desde de cotizar_envio_pedido).
const ORIGEN_ENVIO_NOMBRES = {
  'intendente-lascano': 'Int. Lascano',
  'maestro-quiroga': 'Maestro Quiroga'
};

function nombreOrigenEnvio(id) {
  return ORIGEN_ENVIO_NOMBRES[id] || 'la sucursal';
}

function actualizarLineaEnvio() {
  const linea = document.getElementById('linea-envio');
  const valor = document.getElementById('checkout-envio');
  const detalle = document.getElementById('checkout-envio-detalle');

  if (!linea) return { visible: false, costo: 0 };

  if (!checkoutEsDelivery()) {
    linea.hidden = true;
    linea.style.display = 'none';
    return { visible: false, costo: 0 };
  }

  linea.hidden = false;
  linea.style.display = 'flex';

  if (!tieneDireccionConfirmada()) {
    if (valor) valor.textContent = 'Se calcula con tu direcci\u00f3n';
    if (detalle) detalle.textContent = '';
    return { visible: true, costo: 0, pendiente: true };
  }

  if (envioCotizado) {
    const costo = Math.max(0, Number(envioCotizado.costo_envio) || 0);
    const cuadras = Number(envioCotizado.cuadras);
    if (valor) valor.textContent = formatearPrecioAR(costo);
    if (detalle) {
      detalle.textContent = Number.isFinite(cuadras) && cuadras > 0
        ? `a ${cuadras} cuadra${cuadras === 1 ? '' : 's'} de ${nombreOrigenEnvio(envioCotizado.medido_desde)}`
        : '';
    }
    return { visible: true, costo };
  }

  if (envioCotizando) {
    if (valor) valor.textContent = 'Calculando...';
    if (detalle) detalle.textContent = '';
    return { visible: true, costo: 0, pendiente: true };
  }

  if (valor) valor.textContent = 'A confirmar';
  if (detalle) detalle.textContent = '';
  return { visible: true, costo: 0, pendiente: true };
}

function actualizarResumenPago(subtotal) {
  const totales = calcularTotalesPedido(subtotal);
  const elPago = document.getElementById('checkout-pago-seleccionado');
  const elDescuento = document.getElementById('checkout-descuento');
  const elDescuentoLabel = document.getElementById('checkout-descuento-label');
  const elTotal = document.getElementById('checkout-total');
  const lineaDescuento = document.querySelector('.linea-total.linea-descuento');

  if (elPago) elPago.textContent = totales.pago.nombre;
  if (elDescuentoLabel) {
    elDescuentoLabel.textContent = totales.pago.porcentaje > 0
      ? `(${totales.pago.nombre} ${totales.pago.porcentaje}%)`
      : '';
  }
  if (elDescuento) {
    elDescuento.textContent = `- ${formatearPrecioAR(totales.descuento)}`;
  }

  const envio = actualizarLineaEnvio();
  let totalFinal = Math.max(0, totales.total + (envio.costo || 0));

  // Vista previa únicamente: el monto del cupón lo calcula el servidor
  // (valida_cupon, solo sobre productos sin promo y sin medio de pago con
  // descuento). Acá solo se resta lo que devolvió. El total real y definitivo
  // siempre lo decide crear_pedido en el servidor al confirmar el pedido.
  if (cuponAplicado) {
    totalFinal = Math.max(0, totales.subtotal - cuponAplicado.descuento + (envio.costo || 0));
  }
  // Premio de fidelidad: reemplaza el descuento por pago (el servidor ignora ambos si hay premio).
  if (premioElegido) {
    totalFinal = Math.max(0, totales.subtotal - fidelidadDescuentoPremio(totales.subtotal) + (envio.costo || 0));
  }
  if (elTotal) elTotal.textContent = formatearPrecioAR(totalFinal);
  // El mismo valor va en el botón del pie (lo dibuja el CSS, sin pisar su texto).
  // En delivery sin envío calculado se aclara que falta sumarlo.
  const botonEnviar = document.getElementById('checkout-btn-enviar');
  if (botonEnviar && elTotal) botonEnviar.dataset.total = elTotal.textContent + (envio.pendiente ? ' + envío' : '');
  try { fidelidadActualizarLineaPremio(); } catch (e) {}

  if (lineaDescuento) {
    const hayDescuento = totales.descuento > 0 && !cuponAplicado && !premioElegido;
    lineaDescuento.hidden = !hayDescuento;
    lineaDescuento.style.display = hayDescuento ? 'flex' : 'none'; // Se oculta completamente si no hay descuento
  }
  return { ...totales, costo_envio: envio.costo || 0, total: totalFinal };
}

function mostrarEstadoCupon(texto, tipo = '') {
  const estado = document.getElementById('cupon-estado');
  if (!estado) return;
  estado.textContent = texto;
  estado.classList.toggle('pedix-estado-error', tipo === 'error');
  estado.classList.toggle('pedix-estado-ok', tipo === 'ok');
}

// Items del carrito en el formato que esperan las RPC (el servidor calcula precios).
function itemsCarritoParaServidor() {
  return CARRITO.map((item) => ({
    producto_id: item.productoBaseId,
    variacion_id: item.variacion ? item.variacion.id : null,
    adicionales_ids: (item.adicionalesLista || []).map(adicional => adicional.id),
    cantidad: item.cantidad
  }));
}

function mostrarLineaCupon(visible, montoDescuento, codigo, detalle) {
  const linea = document.getElementById('linea-cupon');
  const elMonto = document.getElementById('checkout-cupon');
  const elCodigo = document.getElementById('checkout-cupon-codigo');
  const elPorcentaje = document.getElementById('checkout-cupon-porcentaje');
  const elDetalle = document.getElementById('checkout-cupon-detalle');
  if (!linea) return;
  linea.hidden = !visible;
  linea.style.display = visible ? 'flex' : 'none';
  // detalle = etiqueta del servidor (027): "Cupón X 20% sobre los productos" o
  // "... sobre productos sin promo" si hay promos. De ahí salen el % y el aviso.
  const texto = (visible && detalle) || '';
  const porcentaje = texto.match(/ (\d+(?:[.,]\d+)?)% sobre /);
  if (elPorcentaje) elPorcentaje.textContent = porcentaje ? ` −${porcentaje[1].replace('.', ',')}%` : '';
  if (elDetalle) elDetalle.hidden = !/ sobre productos sin promo$/.test(texto);
  if (visible) {
    if (elCodigo) elCodigo.textContent = codigo;
    if (elMonto) elMonto.textContent = `−${formatearPrecioAR(montoDescuento)}`;
  }
}

// Un cupón y un premio de fidelidad no se combinan: con cupón aplicado los
// premios quedan deshabilitados hasta quitarlo.
function sincronizarBloqueoPremiosPorCupon() {
  const contenedor = document.getElementById('checkout-premios');
  if (!contenedor) return;
  const hayCupon = !!cuponAplicado;
  contenedor.querySelectorAll('input[name="checkout-premio"]').forEach((radio) => {
    if (radio.value !== '') radio.disabled = hayCupon;
  });
  let aviso = document.getElementById('checkout-premios-aviso-cupon');
  if (hayCupon) {
    if (!aviso) {
      aviso = document.createElement('p');
      aviso.id = 'checkout-premios-aviso-cupon';
      aviso.className = 'pedix-ayuda-texto';
      contenedor.appendChild(aviso);
    }
    aviso.textContent = 'Con un cupón aplicado no podés usar un premio. Quitá el cupón para elegirlo.';
  } else if (aviso) {
    aviso.remove();
  }
}

function quitarCuponAplicado() {
  cuponAplicado = null;
  const input = document.getElementById('cliente-cupon');
  if (input) input.value = '';
  mostrarLineaCupon(false);
  sincronizarBloqueoPremiosPorCupon();
  actualizarResumenPago(obtenerSubtotalCarrito());
}

function programarRevalidarCupon() {
  if (!cuponAplicado) return;
  clearTimeout(cuponRevalidarTimer);
  cuponRevalidarTimer = setTimeout(() => validarCuponActual(cuponAplicado.codigo), 500);
}

async function validarCuponActual(codigoForzado) {
  const input = document.getElementById('cliente-cupon');
  const codigo = String(codigoForzado ?? input?.value ?? '').trim().toUpperCase();

  if (premioElegido) {
    cuponAplicado = null;
    mostrarLineaCupon(false);
    mostrarEstadoCupon('No podés usar un cupón junto con un premio de fidelidad.', 'error');
    pmTrack('apply_coupon_error', { coupon: pmCodigoCupon(codigo), motivo: 'premio_activo' });
    return;
  }

  if (!codigo) {
    cuponAplicado = null;
    mostrarLineaCupon(false);
    mostrarEstadoCupon('');
    actualizarResumenPago(obtenerSubtotalCarrito());
    return;
  }

  const telRaw = document.getElementById('cliente-telefono')?.value;
  const telefonoDigitos = normalizarTelefonoAR(telRaw);
  if (!telefonoDigitos) {
    cuponAplicado = null;
    mostrarLineaCupon(false);
    const vacio = !String(telRaw ?? '').replace(/\D/g, '');
    pmTrack('apply_coupon_error', { coupon: pmCodigoCupon(codigo), motivo: vacio ? 'telefono_faltante' : 'telefono_invalido' });
    if (vacio) mostrarEstadoCupon('Completá tu teléfono primero.', 'error');
    else {
      mostrarEstadoCupon(MSG_TELEFONO_AR, 'error');
      evaluarTelefonoCampo({ enfocar: true });
    }
    actualizarResumenPago(obtenerSubtotalCarrito());
    return;
  }
  if (!cartaActualSucursalId) {
    cuponAplicado = null;
    mostrarLineaCupon(false);
    mostrarEstadoCupon('Elegí tu sucursal primero.', 'error');
    actualizarResumenPago(obtenerSubtotalCarrito());
    return;
  }

  if (cuponValidandoEnCurso) return;
  cuponValidandoEnCurso = true;
  const boton = document.getElementById('btn-aplicar-cupon');
  if (boton) boton.disabled = true;
  mostrarEstadoCupon('Validando cupón...', '');

  try {
    await cargarConfigNube();
    const clienteNube = obtenerClienteNube();
    if (!clienteNube) {
      cuponAplicado = null;
      mostrarLineaCupon(false);
      mostrarEstadoCupon('No se pudo validar el cupón ahora. Probá de nuevo en un momento.', 'error');
      pmTrack('apply_coupon_error', { coupon: pmCodigoCupon(codigo), motivo: 'error_red' });
      return;
    }

    const tipoEntregaActivo = document.querySelector('[data-tipo-entrega].activa');
    const modalidad = tipoEntregaActivo?.dataset.tipoEntrega === 'delivery' ? 'delivery' : 'retiro';
    const pago = obtenerPagoSeleccionado();

    // El servidor calcula todo desde los items (no se manda ningún monto).
    const { data, error } = await conTiempoLimite(clienteNube.rpc('valida_cupon', {
      p_codigo: codigo,
      p_telefono: telefonoDigitos,
      p_items: itemsCarritoParaServidor(),
      p_sucursal_id: cartaActualSucursalId,
      p_modalidad: modalidad,
      p_metodo_pago: pago.tipo,
      p_premio_id: null
    }), 10000);

    if (error) throw error;

    if (data && data.ok) {
      cuponAplicado = {
        codigo,
        descuento: Number(data.descuento) || 0,
        etiqueta: data.etiqueta || '',
        mensaje: data.mensaje || 'Cupón aplicado.'
      };
      mostrarEstadoCupon(data.mensaje || 'Cupón aplicado.', 'ok');
      mostrarLineaCupon(true, cuponAplicado.descuento, codigo, cuponAplicado.etiqueta);
      pmTrack('apply_coupon_ok', { coupon: pmCodigoCupon(codigo), descuento: cuponAplicado.descuento });
      cartelCuponTrasValidar(codigo, true, data);
    } else {
      cuponAplicado = null;
      mostrarLineaCupon(false);
      mostrarEstadoCupon(mensajeCuponRechazado((data && data.mensaje) || 'El cupón no es válido.'), 'error');
      pmTrack('apply_coupon_error', { coupon: pmCodigoCupon(codigo), motivo: pmMotivoCupon(data && data.mensaje) });
      cartelCuponTrasValidar(codigo, false, data);
    }
  } catch (err) {
    console.warn('No se pudo validar el cupón.', err);
    cuponAplicado = null;
    mostrarLineaCupon(false);
    mostrarEstadoCupon('No se pudo validar el cupón. Probá de nuevo.', 'error');
    pmTrack('apply_coupon_error', { coupon: pmCodigoCupon(codigo), motivo: 'error_red' });
  } finally {
    cuponValidandoEnCurso = false;
    if (boton) boton.disabled = false;
    sincronizarBloqueoPremiosPorCupon();
    actualizarResumenPago(obtenerSubtotalCarrito());
  }
}

async function cotizarEnvioCheckout() {
  const token = ++envioCotizacionToken;
  const esDelivery = checkoutEsDelivery();
  const hayDireccion = tieneDireccionConfirmada();
  const sucursalId = cartaActualSucursalId;

  if (!esDelivery || !hayDireccion || !sucursalId) {
    envioCotizado = null;
    envioCotizando = false;
    actualizarResumenPago(obtenerSubtotalCarrito());
    programarRevalidarCupon();
    return;
  }

  const lat = Number(direccionSeleccionadaObjeto.lat);
  const lng = Number(direccionSeleccionadaObjeto.lng);

  envioCotizado = null;
  envioCotizando = true;
  actualizarResumenPago(obtenerSubtotalCarrito());

  try {
    await cargarConfigNube();
    const clienteNube = obtenerClienteNube();
    if (!clienteNube) throw new Error('Supabase no configurado');

    // 040: el servidor mide el envío desde la sucursal de referencia (Int. Lascano).
    const { data, error } = await conTiempoLimite(clienteNube.rpc('cotizar_envio_pedido', {
      p_sucursal_id: sucursalId,
      p_lat: lat,
      p_lng: lng
    }), 8000);

    if (error) throw error;
    if (token !== envioCotizacionToken) return;
    if (!data) throw new Error('Respuesta vacía');
    envioCotizado = data;
  } catch (error) {
    if (token !== envioCotizacionToken) return;
    console.warn('No se pudo cotizar el envío.', error);
    envioCotizado = null;
  } finally {
    if (token === envioCotizacionToken) {
      envioCotizando = false;
      actualizarResumenPago(obtenerSubtotalCarrito());
      programarRevalidarCupon();
    }
  }
}

function programarCotizacionEnvio() {
  return cotizarEnvioCheckout();
}

function renderizarListaCheckout() {
  const contLista = document.getElementById('checkout-lista-items');
  const elSubtotal = document.getElementById('checkout-subtotal');

  if (!contLista) return;
  contLista.innerHTML = '';

  let totalGeneral = 0;

  CARRITO.forEach(item => {
    const subtotalItem = item.precio * item.cantidad;
    totalGeneral += subtotalItem;

    const fila = document.createElement('div');
    fila.className = 'checkout-item';

    const info = document.createElement('div');
    info.className = 'checkout-item-info';

    const nombre = document.createElement('span');
    nombre.className = 'checkout-item-nombre';
    nombre.textContent = item.nombre; // la cantidad ya está en el selector
    info.appendChild(nombre);

    const especificaciones = obtenerEspecificacionesLinea(item);
    if (especificaciones.length > 0) {
      const extras = document.createElement('span');
      extras.className = 'checkout-item-extras';
      // Primero la variante; los adicionales con "+" y sin el "Extra" final. Cada parte no se corta sola.
      const conVariante = item.variacion && item.variacion.nombre ? 1 : 0;
      especificaciones.forEach((parte, i) => {
        const trozo = document.createElement('span');
        const texto = i < conVariante ? parte : `+ ${String(parte).replace(/\s+extra$/i, '')}`;
        trozo.textContent = i < especificaciones.length - 1 ? `${texto} ·` : texto;
        extras.append(trozo, ' ');
      });
      info.appendChild(extras);
    }

    if (item.noDisponible) {
      fila.classList.add('checkout-item-no-disponible');
      const aviso = document.createElement('span');
      aviso.className = 'checkout-item-aviso';
      aviso.textContent = item.motivoNoDisponible || 'Producto no disponible';
      info.appendChild(aviso);
    }

    const acciones = document.createElement('div');
    acciones.className = 'checkout-item-acciones';
    acciones.append(crearSelectorCantidadMini(item), crearBotonEliminarLinea(item, 'btn-eliminar-item'));

    const precio = document.createElement('div');
    precio.className = 'checkout-item-precio';
    const subtotal = document.createElement('span');
    subtotal.className = 'checkout-item-subtotal';
    subtotal.textContent = formatearPrecioAR(subtotalItem);
    precio.appendChild(subtotal);
    if (item.cantidad > 1) {
      const unitario = document.createElement('span');
      unitario.className = 'checkout-item-unitario';
      unitario.textContent = `${formatearPrecioAR(item.precio)} c/u`;
      precio.appendChild(unitario);
    }

    fila.append(info, precio, acciones);
    contLista.appendChild(fila);
  });

  if (CARRITO.length === 0) {
    const vacio = document.createElement('p');
    vacio.className = 'checkout-vacio';
    vacio.textContent = 'Tu pedido está vacío.';
    contLista.appendChild(vacio);
  }

  if (elSubtotal) elSubtotal.textContent = formatearPrecioAR(totalGeneral);
  actualizarResumenPago(totalGeneral);
  programarRevalidarCupon();
}

function sincronizarCheckoutConModalidad() {
  const esMesa = cartaModalidadSeleccionada === 'mesa';
  const grupoEntrega = document.getElementById('form-grupo-entrega');
  const grupoMesa = document.getElementById('form-grupo-mesa');
  const campoDelivery = document.getElementById('campo-delivery-wrap');

  const tipoEntregaActivo = document.querySelector('[data-tipo-entrega].activa');
  const esDeliveryActivo = !tipoEntregaActivo || tipoEntregaActivo.dataset.tipoEntrega === 'delivery';

  if (grupoEntrega) grupoEntrega.hidden = esMesa;
  if (grupoMesa) grupoMesa.hidden = !esMesa;
  if (campoDelivery) {
    campoDelivery.hidden = esMesa;
    campoDelivery.style.display = (esMesa || !esDeliveryActivo) ? 'none' : 'block';
  }
  if (!esMesa) { try { actualizarModalidadesUI(); } catch (error) {} }
}

// Selector Entrega / Pago
document.querySelectorAll('[data-tipo-entrega]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    document.querySelectorAll('[data-tipo-entrega]').forEach(b => b.classList.remove('activa'));
    const objetivo = e.currentTarget;
    objetivo.classList.add('activa');
    const wrapDir = document.getElementById('campo-delivery-wrap');
    if (wrapDir) {
      wrapDir.style.display = objetivo.dataset.tipoEntrega === 'delivery' ? 'block' : 'none';
    }
    if (objetivo.dataset.tipoEntrega !== 'delivery') limpiarErrorDireccion();
    precargarMapaCheckout();
    pmModalidadElegida = objetivo.dataset.tipoEntrega === 'delivery' ? 'delivery' : 'retiro';
    pmTrackUnaVez(`add_payment_info|${pmModalidadElegida}`, 'add_payment_info', {
      currency: 'ARS',
      value: pmSubtotalCarritoGA(),
      items: pmItemsCarritoGA()
    });
    limpiarErrorModalidad();
    actualizarRetiroInfo();
    programarCotizacionEnvio();
  });
});

document.querySelectorAll('[data-tipo-pago]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    document.querySelectorAll('[data-tipo-pago]').forEach(b => {
      b.classList.remove('activa');
      b.setAttribute('aria-pressed', 'false');
    });
    e.currentTarget.classList.add('activa');
    actualizarEtiquetasPago();
    const subtotal = CARRITO.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
    actualizarResumenPago(subtotal);
    programarRevalidarCupon();
  });
});

document.getElementById('btn-aplicar-cupon')?.addEventListener('click', () => validarCuponActual());
document.getElementById('btn-quitar-cupon')?.addEventListener('click', quitarCuponAplicado);
document.getElementById('cliente-telefono')?.addEventListener('input', programarRevalidarCupon);

actualizarEtiquetasPago();

// Búsqueda inteligente en Argentina priorizando lo cercano
document.getElementById('btn-buscar-direccion')?.addEventListener('click', buscarDireccionPedix);
document.getElementById('cliente-direccion-input')?.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    buscarDireccionPedix();
  }
});

function obtenerCentroSucursalActiva() {
  const sucursal = SUCURSALES[cartaActualSucursalId];
  if (sucursal && Number.isFinite(Number(sucursal.lat)) && Number.isFinite(Number(sucursal.lng))) {
    return { lat: Number(sucursal.lat), lng: Number(sucursal.lng) };
  }
  return { lat: -28.4696, lng: -65.7795 };
}

function mostrarEstadoBusquedaPedix(texto, tipo = '') {
  const estado = document.getElementById('pedix-busqueda-estado');
  if (!estado) return;
  estado.textContent = texto;
  estado.classList.toggle('pedix-estado-error', tipo === 'error');
  estado.classList.toggle('pedix-estado-ok', tipo === 'ok');
}

async function buscarDireccionPedix() {
  const input = document.getElementById('cliente-direccion-input');
  const query = input?.value.trim();
  const contLista = document.getElementById('pedix-lista-resultados');
  const contRadios = document.getElementById('pedix-radios-container');
  const btnBuscar = document.getElementById('btn-buscar-direccion');

  if (!query || query.length < 3) {
    mostrarEstadoBusquedaPedix('Ingresá al menos 3 caracteres para buscar.', 'error');
    input?.focus();
    return;
  }

  const coordsRef = obtenerCentroSucursalActiva();
  const claveCache = `${query.toLowerCase()}|${coordsRef.lat.toFixed(2)}|${coordsRef.lng.toFixed(2)}`;
  const token = ++pedixBusquedaToken;

  contLista.hidden = false;
  contRadios.innerHTML = '';
  const cargando = document.createElement('p');
  cargando.className = 'pedix-ayuda-texto';
  cargando.textContent = 'Buscando direcciones...';
  contRadios.appendChild(cargando);

  if (btnBuscar) {
    btnBuscar.disabled = true;
    btnBuscar.setAttribute('aria-busy', 'true');
  }
  mostrarEstadoBusquedaPedix('Buscando direcciones en Catamarca y alrededores...');

  try {
    let resultados = pedixCacheBusquedas.get(claveCache);

    if (!resultados) {
      let url = `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(query)}&countrycodes=ar&limit=12&addressdetails=1&accept-language=es`;
      const delta = 0.45;
      const minLng = coordsRef.lng - delta;
      const minLat = coordsRef.lat - delta;
      const maxLng = coordsRef.lng + delta;
      const maxLat = coordsRef.lat + delta;
      url += `&viewbox=${minLng},${maxLat},${maxLng},${minLat}`;

      const resp = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!resp.ok) throw new Error(`Nominatim respondió ${resp.status}`);
      resultados = await resp.json();
      if (!Array.isArray(resultados)) resultados = [];
      pedixCacheBusquedas.set(claveCache, resultados);
    }

    if (token !== pedixBusquedaToken) return;

    const resultadosConDistancia = resultados
      .map((res) => {
        const lat = parseFloat(res.lat);
        const lng = parseFloat(res.lon);
        return {
          ...res,
          lat,
          lng,
          distancia: calcularDistanciaKm(coordsRef.lat, coordsRef.lng, lat, lng)
        };
      })
      .filter((res) => Number.isFinite(res.lat) && Number.isFinite(res.lng))
      .sort((a, b) => a.distancia - b.distancia)
      .slice(0, 6);

    contRadios.innerHTML = '';

    if (resultadosConDistancia.length === 0) {
      const sinResultados = document.createElement('p');
      sinResultados.className = 'pedix-ayuda-texto';
      sinResultados.textContent = 'No encontramos direcciones coincidentes. Probá con calle y número, o ubicá el punto manualmente en el mapa.';
      contRadios.appendChild(sinResultados);
      mostrarEstadoBusquedaPedix('Sin resultados. Podés marcar tu ubicación manualmente.', 'error');
      return;
    }

    resultadosConDistancia.forEach((res) => {
      const label = document.createElement('label');
      label.className = 'pedix-radio-item';

      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'pedix_dir_option';
      radio.value = `${res.lat},${res.lng}`;

      const info = document.createElement('span');
      info.className = 'pedix-radio-info';

      const texto = document.createElement('span');
      texto.className = 'pedix-radio-texto';
      texto.textContent = res.display_name || 'Dirección sin nombre';

      const distancia = document.createElement('span');
      distancia.className = 'pedix-radio-distancia';
      distancia.textContent = `a ${res.distancia.toFixed(1).replace('.', ',')} km del local`;

      info.append(texto, distancia);
      label.append(radio, info);

      radio.addEventListener('change', () => {
        confirmarDireccionPedix({
          texto: res.display_name || 'Dirección seleccionada',
          lat: res.lat,
          lng: res.lng
        });
      });

      contRadios.appendChild(label);
    });

    mostrarEstadoBusquedaPedix(`Encontramos ${resultadosConDistancia.length} direcciones ordenadas por cercanía.`, 'ok');
  } catch (err) {
    if (token !== pedixBusquedaToken) return;
    console.error(err);
    contRadios.innerHTML = '';
    const error = document.createElement('p');
    error.className = 'pedix-ayuda-texto pedix-estado-error';
    error.textContent = 'No pudimos buscar direcciones en este momento. Revisá tu conexión o marcá el punto en el mapa.';
    contRadios.appendChild(error);
    mostrarEstadoBusquedaPedix('Error al buscar direcciones.', 'error');
  } finally {
    if (token === pedixBusquedaToken && btnBuscar) {
      btnBuscar.disabled = false;
      btnBuscar.removeAttribute('aria-busy');
    }
  }
}

function mostrarErrorCampo(input, error, mensaje) {
  if (input) {
    input.classList.add('campo-invalido');
    input.setAttribute('aria-invalid', 'true');
  }
  if (error) {
    error.textContent = mensaje;
    error.hidden = false;
    // Un solo mensaje a la vez: el error reemplaza a la ayuda fija del campo.
    const ayuda = input && input.id ? document.getElementById(input.id + '-ayuda') : null;
    if (ayuda) ayuda.hidden = true;
  }
}

function limpiarErrorCampo(input, error) {
  if (input) {
    input.classList.remove('campo-invalido');
    input.removeAttribute('aria-invalid');
  }
  if (error) {
    error.textContent = '';
    error.hidden = true;
    const ayuda = input && input.id ? document.getElementById(input.id + '-ayuda') : null;
    if (ayuda) ayuda.hidden = false;
  }
}

function mostrarErrorDireccion(mensaje) {
  const input = document.getElementById('cliente-direccion-input');
  const error = document.getElementById('cliente-direccion-error');
  mostrarErrorCampo(input, error, mensaje);
  input?.focus();
  input?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function limpiarErrorDireccion() {
  limpiarErrorCampo(
    document.getElementById('cliente-direccion-input'),
    document.getElementById('cliente-direccion-error')
  );
}

function validarNombreCliente() {
  const input = document.getElementById('cliente-nombre');
  const error = document.getElementById('cliente-nombre-error');
  const nombre = normalizarTextoMensaje(input?.value, true);
  if (nombre.length < 2) {
    mostrarErrorCampo(input, error, 'Ingresá tu nombre y apellido.');
    input?.focus();
    return null;
  }
  limpiarErrorCampo(input, error);
  return nombre;
}

// Única regla de teléfono (checkout, cupón, premios, envío). opciones.enfocar: marca error y enfoca;
// opciones.mensajeVacio: texto si está vacío (null = sin error por vacío). Devuelve 10 dígitos o null.
function evaluarTelefonoCampo(opciones = {}) {
  const input = document.getElementById('cliente-telefono');
  const error = document.getElementById('cliente-telefono-error');
  const telefonoVisible = normalizarTelefono(input?.value);
  const digitos = telefonoVisible.replace(/\D/g, '');
  const fallar = (mensaje) => {
    if (mensaje) mostrarErrorCampo(input, error, mensaje);
    if (opciones.enfocar) input?.focus();
    return null;
  };

  if (!digitos) {
    limpiarErrorCampo(input, error);
    return fallar(opciones.mensajeVacio === undefined ? 'Ingresá un teléfono de contacto.' : opciones.mensajeVacio);
  }
  const tel10 = normalizarTelefonoAR(telefonoVisible);
  if (!tel10) return fallar(MSG_TELEFONO_AR);

  // Se muestra y se envía el formato nuevo (10 dígitos).
  if (input && opciones.reescribir !== false) input.value = tel10;
  limpiarErrorCampo(input, error);
  return tel10;
}

function validarTelefonoCliente() {
  return evaluarTelefonoCampo({ enfocar: true });
}

document.getElementById('cliente-nombre')?.addEventListener('input', () => {
  limpiarErrorCampo(
    document.getElementById('cliente-nombre'),
    document.getElementById('cliente-nombre-error')
  );
});

document.getElementById('cliente-telefono')?.addEventListener('input', (e) => {
  const normalizado = normalizarTelefono(e.currentTarget.value);
  if (normalizado !== e.currentTarget.value) e.currentTarget.value = normalizado;
  // Mientras escribe: se quita el error si ya es válido; se marca recién con 10+ dígitos inválidos
  // (con menos todavía está tipeando; el blur lo avisa).
  const digitos = normalizado.replace(/\D/g, '');
  const input = e.currentTarget;
  const error = document.getElementById('cliente-telefono-error');
  if (normalizarTelefonoAR(normalizado) || !digitos) limpiarErrorCampo(input, error);
  else if (digitos.length >= 10) mostrarErrorCampo(input, error, MSG_TELEFONO_AR);
});

document.getElementById('cliente-telefono')?.addEventListener('blur', (e) => {
  const normalizado = normalizarTelefono(e.currentTarget.value);
  if (normalizado) e.currentTarget.value = normalizado;
  evaluarTelefonoCampo({ mensajeVacio: null });
});

document.getElementById('cliente-direccion-input')?.addEventListener('input', limpiarErrorDireccion);

function confirmarDireccionPedix(obj) {
  const lat = Number(obj && obj.lat);
  const lng = Number(obj && obj.lng);
  const texto = normalizarTextoMensaje(obj && obj.texto, true);

  if (!texto || !Number.isFinite(lat) || !Number.isFinite(lng)) {
    mostrarErrorDireccion('No pudimos validar la ubicación. Buscá otra dirección o marcá el punto en el mapa.');
    return;
  }

  direccionSeleccionadaObjeto = { texto, lat, lng };
  mapaModoManual = false;
  limpiarErrorDireccion();
  programarCotizacionEnvio();

  const buscador = document.getElementById('pedix-buscador-contenedor');
  const lista = document.getElementById('pedix-lista-resultados');
  const textoFinal = document.getElementById('pedix-direccion-texto-final');
  const confirmado = document.getElementById('pedix-confirmado-container');

  if (buscador) buscador.style.display = 'none';
  if (lista) lista.hidden = true;
  if (textoFinal) textoFinal.textContent = texto;
  if (confirmado) confirmado.hidden = false;

  mostrarEstadoBusquedaPedix('Dirección seleccionada. Podés ajustar el punto desde el mapa.', 'ok');
  requestAnimationFrame(() => inicializarMiniMapa(lat, lng));
}

// Se adelanta la descarga del mapa cuando el checkout es con delivery.
function precargarMapaCheckout() {
  if (cartaModalidadSeleccionada === 'mesa' || !checkoutEsDelivery()) return;
  PM.cargarLeaflet().catch(() => {}); // si falla, avisa la caja que lo pida
}

function inicializarMiniMapa(lat, lng) {
  const container = document.getElementById('pedix-mini-mapa');
  if (!container) return;

  if (miniMapaLeaflet) {
    miniMapaLeaflet.remove();
    miniMapaLeaflet = null;
  }
  miniMapaMarker = null;
  container.onclick = null;
  container.innerHTML = '';

  PM.conMapa(container, {
    error: 'No pudimos cargar el mapa. Tu dirección quedó guardada: podés enviar el pedido igual.',
    listo: () => {
      // Si se cerró el checkout mientras cargaba, se arma al volver a abrirlo.
      if (!document.getElementById('checkout-panel')?.classList.contains('abierto')) return;
      crearMiniMapa(container, lat, lng);
    }
  });
}

function crearMiniMapa(container, lat, lng) {
  miniMapaLeaflet = L.map('pedix-mini-mapa', {
    center: [lat, lng],
    zoom: 16,
    zoomControl: false,
    dragging: false,
    scrollWheelZoom: false,
    doubleClickZoom: false,
    boxZoom: false,
    keyboard: false,
    tap: false
  });

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
  }).addTo(miniMapaLeaflet);

  miniMapaMarker = L.marker([lat, lng]).addTo(miniMapaLeaflet);

  miniMapaLeaflet.on('click', abrirMapaFullscreen);
  container.onclick = abrirMapaFullscreen;

  requestAnimationFrame(() => {
    if (miniMapaLeaflet) miniMapaLeaflet.invalidateSize();
  });
}

function resetearDireccionCheckout() {
  direccionSeleccionadaObjeto = null;
  mapaModoManual = false;
  envioCotizacionToken++;
  envioCotizado = null;
  envioCotizando = false;
  limpiarErrorDireccion();

  const buscador = document.getElementById('pedix-buscador-contenedor');
  const lista = document.getElementById('pedix-lista-resultados');
  const confirmado = document.getElementById('pedix-confirmado-container');
  const input = document.getElementById('cliente-direccion-input');
  const estado = document.getElementById('pedix-busqueda-estado');
  const radios = document.getElementById('pedix-radios-container');

  if (buscador) buscador.style.display = '';
  if (lista) lista.hidden = true;
  if (confirmado) confirmado.hidden = true;
  if (radios) radios.innerHTML = '';
  if (input) input.value = '';
  if (estado) {
    estado.textContent = 'Buscá y seleccioná tu dirección; si no aparece, podés ajustar el punto exacto desde el mapa.';
    estado.classList.remove('pedix-estado-error', 'pedix-estado-ok');
  }
  PM.cancelarMapa(document.getElementById('pedix-mini-mapa'));
  if (miniMapaLeaflet) {
    miniMapaLeaflet.remove();
    miniMapaLeaflet = null;
    miniMapaMarker = null;
  }
  miniMapaMarker = null;
}

document.getElementById('btn-editar-direccion')?.addEventListener('click', () => {
  resetearDireccionCheckout();
  const input = document.getElementById('cliente-direccion-input');
  if (input) input.focus();
});

document.getElementById('btn-ubicacion-manual')?.addEventListener('click', () => {
  mapaModoManual = true;
  abrirMapaFullscreen();
});

// "Listo" no confirma nada mientras carga; si falló, pasa a "Cerrar" para no quedar trabado.
function estadoBotonMapa(texto, deshabilitado) {
  const boton = document.getElementById('btn-confirmar-mapa-fullscreen');
  if (!boton) return;
  boton.textContent = texto;
  boton.disabled = deshabilitado;
}

function abrirMapaFullscreen() {
  const modal = document.getElementById('modal-mapa-fullscreen');
  if (!modal || fullMapaInicializando) return;

  let centro = obtenerCentroSucursalActiva();
  if (direccionSeleccionadaObjeto) {
    centro = { lat: direccionSeleccionadaObjeto.lat, lng: direccionSeleccionadaObjeto.lng };
  }

  modal.hidden = false;
  fullMapaInicializando = true;

  requestAnimationFrame(() => {
    if (modal.hidden) {
      fullMapaInicializando = false;
      return;
    }

    if (fullMapaLeaflet) {
      fullMapaLeaflet.remove();
      fullMapaLeaflet = null;
    }
    fullMapaMarker = null; // que "Listo" no use el punto de un mapa anterior
    estadoBotonMapa('Listo', false);

    PM.conMapa(document.getElementById('mapa-fullscreen-leaflet'), {
      error: 'No pudimos cargar el mapa. Reintentá, o cerrá y buscá tu dirección por nombre.',
      alEsperar: () => {
        fullMapaInicializando = true;
        estadoBotonMapa('Listo', true);
      },
      alFallar: () => {
        fullMapaInicializando = false;
        estadoBotonMapa('Cerrar', false);
      },
      cerrar: () => {
        modal.hidden = true;
        mapaModoManual = false;
        fullMapaInicializando = false;
      },
      listo: () => {
        if (modal.hidden) {
          fullMapaInicializando = false;
          return;
        }
        estadoBotonMapa('Listo', false);
        crearMapaFullscreen(centro);
      }
    });
  });
}

function crearMapaFullscreen(centro) {
  fullMapaLeaflet = L.map('mapa-fullscreen-leaflet').setView([centro.lat, centro.lng], 17);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
  }).addTo(fullMapaLeaflet);

  fullMapaMarker = L.marker([centro.lat, centro.lng], { draggable: true }).addTo(fullMapaLeaflet);

  fullMapaLeaflet.on('click', (e) => {
    fullMapaMarker.setLatLng(e.latlng);
  });

  setTimeout(() => {
    if (fullMapaLeaflet) fullMapaLeaflet.invalidateSize();
    fullMapaInicializando = false;
  }, 60);
}

document.getElementById('btn-confirmar-mapa-fullscreen')?.addEventListener('click', () => {
  const modal = document.getElementById('modal-mapa-fullscreen');

  if (fullMapaMarker) {
    const pos = fullMapaMarker.getLatLng();
    const texto = (direccionSeleccionadaObjeto && direccionSeleccionadaObjeto.texto)
      ? direccionSeleccionadaObjeto.texto
      : 'Ubicación marcada en el mapa';

    const objeto = {
      texto,
      lat: pos.lat,
      lng: pos.lng
    };

    if (mapaModoManual || !direccionSeleccionadaObjeto) {
      confirmarDireccionPedix(objeto);
    } else {
      direccionSeleccionadaObjeto.lat = pos.lat;
      direccionSeleccionadaObjeto.lng = pos.lng;
      mostrarEstadoBusquedaPedix('Ubicación ajustada en el mapa.', 'ok');
      programarCotizacionEnvio();

      if (miniMapaLeaflet && miniMapaMarker) {
        miniMapaLeaflet.setView([pos.lat, pos.lng], 16);
        miniMapaMarker.setLatLng([pos.lat, pos.lng]);
      } else {
        inicializarMiniMapa(pos.lat, pos.lng); // no había cargado
      }
    }
  }

  mapaModoManual = false;
  fullMapaInicializando = false;
  if (modal) modal.hidden = true;
});

// Envío del Formulario con Emojis Seguros en Unicode
function generarUuidPedido() {
  if (window.crypto && typeof window.crypto.randomUUID === 'function') {
    return window.crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (caracter) => {
    const azar = Math.floor(Math.random() * 16);
    const valor = caracter === 'x' ? azar : ((azar & 0x3) | 0x8);
    return valor.toString(16);
  });
}

const IDEMPOTENCY_STORAGE_KEY = 'pm_idempotency_pedido';
const IDEMPOTENCY_TTL_MS = 30 * 60 * 1000;

// Huella del pedido: si cambia algo del carrito/pago/cupón/premio, corresponde otra key.
function huellaPedidoCheckout({ modalidad, pagoTipo, cupon, premioId }) {
  const items = CARRITO.map((item) => [
    item.productoBaseId,
    item.variacion ? item.variacion.id : null,
    (item.adicionalesLista || []).map(a => a.id).sort(),
    item.cantidad
  ]);
  return JSON.stringify([cartaActualSucursalId, modalidad, pagoTipo, cupon || null, premioId || null, items]);
}

function obtenerIdempotencyKeyPedido(huella) {
  try {
    const guardado = JSON.parse(sessionStorage.getItem(IDEMPOTENCY_STORAGE_KEY) || 'null');
    if (guardado && guardado.key && guardado.huella === huella
        && (Date.now() - Number(guardado.ts)) < IDEMPOTENCY_TTL_MS) {
      checkoutIdempotencyKey = guardado.key;
      return guardado.key;
    }
  } catch (error) {}
  checkoutIdempotencyKey = generarUuidPedido();
  try {
    sessionStorage.setItem(IDEMPOTENCY_STORAGE_KEY, JSON.stringify({ key: checkoutIdempotencyKey, huella, ts: Date.now() }));
  } catch (error) {}
  return checkoutIdempotencyKey;
}

function borrarIdempotencyKeyPedido() {
  checkoutIdempotencyKey = null;
  try { sessionStorage.removeItem(IDEMPOTENCY_STORAGE_KEY); } catch (error) {}
}

function esErrorDeRed(error) {
  if (!error) return false;
  if (error.esTimeout) return true;
  if (esRechazoPedido(error)) return false;
  return error.name === 'TypeError' || /failed to fetch|network|load failed|timeout|timed out/i.test(String(error.message || ''));
}

// Un solo reintento con la misma key ante timeout/red; si el servidor ya tenía el pedido, lo devuelve.
async function crearPedidoConReintento(clienteNube, payload) {
  try {
    const { data, error } = await conTiempoLimite(clienteNube.rpc('crear_pedido', payload), 10000);
    if (error) throw error;
    return data;
  } catch (error) {
    if (!esErrorDeRed(error)) throw error;
    await new Promise((resolve) => setTimeout(resolve, 2000));
    const { data, error: errorReintento } = await conTiempoLimite(clienteNube.rpc('crear_pedido', payload), 10000);
    if (errorReintento) throw errorReintento;
    return data;
  }
}

function itemsPedidoDesdeRespuesta(pedido) {
  if (!pedido || !Array.isArray(pedido.items)) return null;
  return pedido.items.map((item) => {
    const especificaciones = [];
    if (item.variacion && item.variacion.nombre) especificaciones.push(item.variacion.nombre);
    if (Array.isArray(item.adicionales)) {
      item.adicionales.forEach((adicional) => {
        if (adicional && adicional.nombre) especificaciones.push(adicional.nombre);
      });
    }
    const subtotalItem = Number(item.subtotal) || 0;
    return {
      nombre: item.nombre || item.producto_id || 'Producto',
      cantidad: Number(item.cantidad) || 0,
      subtotal: subtotalItem,
      especificaciones,
      variacion: item.variacion && item.variacion.nombre ? item.variacion.nombre : '',
      adicionales: Array.isArray(item.adicionales)
        ? item.adicionales.filter((a) => a && a.nombre).map((a) => ({ nombre: a.nombre, cantidad: Number(a.cantidad) || 1 }))
        : [],
      regalo: item.es_regalo === true || item.regalo === true || subtotalItem === 0,
      categoria: item.categoria_nombre || item.categoria || categoriaNombreDeProducto(item.producto_id || item.id)
    };
  });
}

// Emojis del mensaje de WhatsApp: solo escapes unicode (nunca literales en el archivo).
const EMOJI_WA = Object.freeze({
  saludo: '\u{1F44B}',
  pedido: '\u{1F924}',
  nombre: '\u{1F464}',
  telefono: '\u{1F4DE}',
  programado: '\u{23F0}',
  retiro: '\u{1F3C3}',
  delivery: '\u{1F6F5}',
  direccion: '\u{1F4CD}',
  referencia: '\u{1F4DD}',
  ubicacion: '\u{1F5FA}\u{FE0F}',
  gracias: '\u{1F64F}'
});

// Dato del cliente a una línea y sin los caracteres que rompen el formato de WhatsApp (* _ ~ `).
function textoWhatsapp(valor) {
  return normalizarTextoMensaje(valor, true).replace(/[*_~`]/g, ' ').replace(/\s+/g, ' ').trim();
}

// Nombre de la categoría de un producto (para agrupar el detalle del mensaje). '' si no se encuentra.
function categoriaNombreDeProducto(productoId) {
  const productos = (CARTAS_UNIFICADAS && CARTAS_UNIFICADAS.productos) || [];
  const categorias = (CARTAS_UNIFICADAS && CARTAS_UNIFICADAS.categorias) || [];
  const prod = productos.find((p) => p && String(p.id) === String(productoId));
  if (!prod) return '';
  const cat = categorias.find((c) => c && String(c.id) === String(prod.categoria));
  return cat ? String(cat.nombre || cat.titulo || '') : '';
}

function construirMensajePedido({
  sucursal,
  nombre,
  telefono,
  esDelivery,
  direccion,
  lat,
  lng,
  pago,
  notas,
  items,
  totales,
  numeroOrden,
  sinRegistrar,
  cuponAplicadoEnPedido,
  premioAplicadoEnPedido,
  cuponNoAplicado,
  programadoPara,
  fechaPedido
}) {
  const E = EMOJI_WA;
  const nombreNegocio = textoWhatsapp((CONFIG_APP.negocio && CONFIG_APP.negocio.nombre) || 'Piedra Mora');
  const subtotal = Number(totales.subtotal) || 0;
  const descuento = Number(totales.descuento) || 0;
  const envio = Number(totales.costo_envio) || 0;
  const total = Number(totales.total) || 0;
  const porcentaje = Number(pago.porcentaje) || 0;
  const bloques = [];

  if (sinRegistrar) bloques.push('*PEDIDO SIN REGISTRAR*');
  bloques.push(`_\u{A1}Hola ${nombreNegocio}! ${E.saludo} Te paso el resumen de mi pedido_`);

  // Datos del pedido: etiquetas en negrita sin emoji
  const pf = partesAR(fechaPedido instanceof Date && !Number.isNaN(fechaPedido.getTime()) ? fechaPedido : new Date());
  const datos = [];
  if (numeroOrden) datos.push(`*Pedido:* ${textoWhatsapp(numeroOrden)}`);
  datos.push(`*Sucursal:* ${textoWhatsapp(sucursal.nombre)}`);
  datos.push(`*Fecha:* ${pf.d}/${pf.m}/${String(pf.y).slice(-2)} - ${pf.hh}:${pf.mm} hs`);
  bloques.push(datos.join('\n'));

  // Cliente (con emoji)
  const cliente = [
    `${E.nombre} ${textoWhatsapp(nombre)}`,
    `${E.telefono} ${PM.formatearTelefonoAR(telefono)}`
  ];
  if (programadoPara) {
    cliente.push(`${E.programado} *PEDIDO PROGRAMADO* para el ${diaMesAR(programadoPara)} a las ${horaAR(programadoPara)}`);
  }
  bloques.push(cliente.join('\n'));

  // Pago
  const pagoTxt = [];
  pagoTxt.push(`*Forma de pago:* ${textoWhatsapp(pago.nombre)}${porcentaje > 0 ? ` (${porcentaje}% de descuento)` : ''}`);
  if (cuponAplicadoEnPedido) pagoTxt.push(`*Cup\u{F3}n:* ${textoWhatsapp(cuponAplicadoEnPedido)}`);
  else if (premioAplicadoEnPedido) pagoTxt.push(`*Premio de fidelidad:* ${textoWhatsapp(premioAplicadoEnPedido)}`);
  const cfgPago = (CONFIG_APP.pagos && pago.tipo && CONFIG_APP.pagos[pago.tipo]) || {};
  if (pago.tipo === 'transferencia') {
    if (cfgPago.alias) pagoTxt.push(`*Alias:* ${textoWhatsapp(cfgPago.alias)}`);
    if (cfgPago.cbu) pagoTxt.push(`*CBU:* ${textoWhatsapp(cfgPago.cbu)}`);
    if (cfgPago.titular) pagoTxt.push(`*Titular:* ${textoWhatsapp(cfgPago.titular)}`);
  }
  bloques.push(pagoTxt.join('\n'));

  // Entrega: una sola línea de modalidad (misma fuente que p_modalidad)
  const entrega = [];
  if (esDelivery) {
    entrega.push(`${E.delivery} Delivery`);
    if (direccion) entrega.push(`${E.direccion} ${textoWhatsapp(direccion)}`);
    if (notas) entrega.push(`${E.referencia} ${textoWhatsapp(notas)}`);
    const latN = lat === null || lat === undefined || lat === '' ? NaN : Number(lat);
    const lngN = lng === null || lng === undefined || lng === '' ? NaN : Number(lng);
    if (Number.isFinite(latN) && Number.isFinite(lngN)) {
      entrega.push(`${E.ubicacion} https://www.google.com/maps?q=${latN},${lngN}`);
    }
  } else {
    entrega.push(`${E.retiro} Retira personalmente (${textoWhatsapp(sucursal.nombre)})`);
    if (notas) entrega.push(`${E.referencia} ${textoWhatsapp(notas)}`);
  }
  bloques.push(entrega.join('\n'));

  // Productos agrupados por categoría
  const grupos = new Map();
  (items || []).forEach((item) => {
    const clave = item.categoria ? textoWhatsapp(item.categoria).toUpperCase() : '';
    if (!grupos.has(clave)) grupos.set(clave, []);
    const lineas = grupos.get(clave);
    const cantidad = Number(item.cantidad) || 1;
    const nombreItem = textoWhatsapp(item.nombre).toUpperCase();
    if (item.regalo) {
      lineas.push(`${cantidad}x ${nombreItem} (regalo): $0`);
    } else {
      const variacion = item.variacion ? ` (${textoWhatsapp(item.variacion).toUpperCase()})` : '';
      lineas.push(`${cantidad}x ${nombreItem}${variacion}: ${formatearPrecioAR(Number(item.subtotal) || 0)}`);
    }
    (Array.isArray(item.adicionales) ? item.adicionales : []).forEach((adicional) => {
      if (adicional && adicional.nombre) {
        lineas.push(`    \u{2022} ${Number(adicional.cantidad) || 1}x ${textoWhatsapp(adicional.nombre)}`);
      }
    });
  });
  bloques.push(`${E.pedido} *Mi pedido:*`);
  grupos.forEach((lineas, clave) => {
    bloques.push((clave ? `*${clave}*\n` : '') + lineas.join('\n'));
  });

  // Totales: solo el descuento que aplica
  const totalesTxt = [`Subtotal: ${formatearPrecioAR(subtotal)}`];
  if (descuento > 0) {
    const etiquetaDescuento = premioAplicadoEnPedido
      ? 'Descuento premio'
      : (cuponAplicadoEnPedido ? 'Descuento cup\u{F3}n' : 'Descuento medio de pago');
    totalesTxt.push(`${etiquetaDescuento}: -${formatearPrecioAR(descuento)}`);
  }
  if (envio > 0) totalesTxt.push(`Costo de env\u{ED}o: +${formatearPrecioAR(envio)}`);
  totalesTxt.push(`*TOTAL:* *${formatearPrecioAR(total)}*`);
  bloques.push(totalesTxt.join('\n'));

  if (cuponNoAplicado) {
    bloques.push('_Cup\u{F3}n no aplicado: no se pudo validar sin registrar el pedido. Se envi\u{F3} sin ese descuento._');
  }
  bloques.push(`_Espero tu respuesta para confirmar mi pedido_ ${E.gracias}`);
  return bloques.join('\n\n');
}

function abrirEnlaceWhatsapp(ventana, link) {
  if (ventana && !ventana.closed) {
    try {
      ventana.location.href = link;
      return;
    } catch (error) {}
  }
  const nueva = window.open(link, '_blank');
  if (nueva) {
    try { nueva.opener = null; } catch (error) {}
    return;
  }
  window.location.href = link;
}

function conTiempoLimite(promesa, milisegundos) {
  return new Promise((resolve, reject) => {
    const temporizador = setTimeout(() => {
      const error = new Error('Tiempo de espera agotado');
      error.esTimeout = true;
      reject(error);
    }, milisegundos);

    Promise.resolve(promesa).then(
      (valor) => {
        clearTimeout(temporizador);
        resolve(valor);
      },
      (error) => {
        clearTimeout(temporizador);
        reject(error);
      }
    );
  });
}

function esRechazoPedido(error) {
  if (!error || error.esTimeout) return false;
  if (error.code !== undefined && error.code !== null && String(error.code) === 'P0001') return true;
  return /[áéíóúñü¿¡]/i.test(String(error.message || ''));
}

function esRechazoPorAgotado(error) {
  return /agotad/i.test(String((error && error.message) || ''));
}

// Mensajes exactos que puede devolver pm_validar_cupon al rechazar un cupón
// (ver supabase/migrations/018_cupones.sql). Solo si el rechazo es por el cupón
// se reintenta crear_pedido sin él; cualquier otro motivo sigue el flujo normal.
function esRechazoPorCupon(error) {
  const mensaje = String((error && error.message) || '')
    .normalize('NFD')
    .replace(new RegExp('[\\u0300-\\u036f]', 'g'), '')
    .toLowerCase();
  if (!mensaje) return false;
  const patrones = [
    'cupon no es valido',
    'vencido',
    'ya usaste',
    'minimo',
    'primera compra',
    'usos disponibles',
    'ya tenes un descuento mayor',
    'vigente'
  ];
  return patrones.some((patron) => mensaje.includes(patron));
}

function extraerProductoAgotado(mensaje) {
  const coincidencia = String(mensaje || '').match(/"([^"]+)"\s+(?:está|esta)\s+agotad/i);
  return coincidencia ? coincidencia[1] : '';
}

function normalizarNombreProducto(valor) {
  return String(valor || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function quitarProductoAgotadoDelCarrito(nombre) {
  const clave = normalizarNombreProducto(nombre);
  if (!clave) return 0;
  const cantidadAnterior = CARRITO.length;
  CARRITO = CARRITO.filter(item => {
    if (normalizarNombreProducto(item.nombre) === clave) return false;
    const producto = CARTAS_UNIFICADAS.productos.find(prod => prod.id === item.productoBaseId);
    return normalizarNombreProducto(producto && producto.nombre) !== clave;
  });
  return cantidadAnterior - CARRITO.length;
}

function cerrarVentanaPedido(ventana) {
  if (ventana && !ventana.closed) {
    try { ventana.close(); } catch (error) {}
  }
}

// Bloquea el envío y nombra lo agotado.
function avisarNoDisponibles() {
  const fuera = CARRITO.filter(item => item.noDisponible);
  if (!fuera.length) return false;
  const agotado = fuera.map(item => CARTAS_UNIFICADAS.productos.find(p => p.id === item.productoBaseId))
    .find(prod => prod && PM.productoEstaAgotado(prod));
  mostrarAvisoPM(agotado
    ? `"${agotado.nombre}": ${PM.textoAgotado(agotado).toLowerCase()}. Quitalo del pedido para enviarlo.`
    : 'Hay productos o adicionales que ya no están disponibles. Revisá el pedido antes de continuar.');
  pmTrackErrorCheckout(agotado ? 'producto_agotado' : 'producto_no_disponible');
  renderizarListaCheckout();
  return true;
}

document.getElementById('checkout-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (pedidoEnviando) return;

  const sucursal = SUCURSALES[cartaActualSucursalId];
  if (!sucursal) return;
  if (!cartaPermitePedidos()) {
    mostrarAvisoPM('Esta carta es solo para consulta. El pedido lo toma el personal del local.');
    return;
  }
  if (CARRITO.length === 0) {
    mostrarAvisoPM('Tu pedido está vacío.');
    return;
  }

  recalcularPreciosCarrito();
  if (avisarNoDisponibles()) return;

  const nombre = validarNombreCliente();
  if (!nombre) { pmTrackErrorCheckout('validacion_nombre'); return; }

  const telefono = validarTelefonoCliente();
  if (!telefono) { pmTrackErrorCheckout('validacion_telefono'); return; }

  const esMesa = cartaModalidadSeleccionada === 'mesa';
  if (esMesa) {
    mostrarAvisoPM('Esta carta es solo para consulta. El pedido lo toma el personal del local.');
    return;
  }

  // Horario del servidor: se refresca antes de enviar. Si está cerrado y no se
  // eligió programar, no se envía: se ofrece programar. El servidor decide igual.
  const progAntes = leerProgramadoCheckout();
  pedidoEnviando = true;
  await Promise.all([
    refrescarEstados(true).catch(() => {}),
    conTiempoLimite(refrescarCartaActual(), 3000).catch(() => {}) // si no llega, el servidor rechaza igual
  ]);
  pedidoEnviando = false;
  actualizarVistaEstadoCarta();
  recalcularPreciosCarrito();
  if (avisarNoDisponibles()) return;
  if (!obtenerEstadoSucursal(cartaActualSucursalId).abierto && !progAntes.programado) {
    mostrarErrorProgramar('Ahora estamos cerrados. Elegí cuándo querés tu pedido y enviá de nuevo.');
    pmTrackErrorCheckout('local_cerrado');
    return;
  }
  const prog = leerProgramadoCheckout();
  if (prog.error) {
    mostrarErrorProgramar(prog.error);
    pmTrackErrorCheckout('programacion_invalida');
    return;
  }

  const tipoEntregaEl = document.querySelector('[data-tipo-entrega].activa');
  const tipoEntrega = esMesa
    ? 'Mesa (salón)'
    : (tipoEntregaEl && tipoEntregaEl.dataset.tipoEntrega === 'delivery' ? 'Delivery' : 'Retiro / Takeaway');

  let direccionTexto = '';
  let direccionFormateada = '';
  let lat = null;
  let lng = null;
  if (tipoEntrega === 'Delivery') {
    direccionTexto = normalizarTextoMensaje(direccionSeleccionadaObjeto?.texto, true);
    lat = Number(direccionSeleccionadaObjeto?.lat);
    lng = Number(direccionSeleccionadaObjeto?.lng);

    if (!direccionTexto || !Number.isFinite(lat) || !Number.isFinite(lng)) {
      mostrarErrorDireccion('Seleccioná una dirección de la lista o marcá tu ubicación en el mapa.');
      pmTrackErrorCheckout('validacion_direccion');
      return;
    }
    direccionFormateada = `${direccionTexto} — GPS: https://www.google.com/maps?q=${lat},${lng}`;
  }

  try {
    const descuentosNube = await cargarDescuentosPagoNube();
    if (descuentosNube) aplicarDescuentosPagoConfig(descuentosNube);
  } catch (error) {}
  const pago = obtenerPagoSeleccionado();
  const notas = normalizarTextoMensaje(document.getElementById('cliente-notas')?.value, false);

  const numeroWsp = String((sucursal.botones && sucursal.botones.whatsapp) || sucursal.whatsapp || '').replace(/\D/g, '');
  if (!numeroWsp) {
    mostrarAvisoPM('La sucursal no tiene un número de WhatsApp configurado.');
    return;
  }

  const itemsCliente = CARRITO.map((item) => ({
    nombre: item.nombre,
    cantidad: item.cantidad,
    subtotal: item.precio * item.cantidad,
    especificaciones: obtenerEspecificacionesLinea(item),
    variacion: item.variacion && item.variacion.nombre ? item.variacion.nombre : '',
    adicionales: Array.isArray(item.adicionalesLista)
      ? item.adicionalesLista.filter((a) => a && a.nombre).map((a) => ({ nombre: a.nombre, cantidad: Number(a.cantidad) || 1 }))
      : [],
    regalo: false,
    categoria: categoriaNombreDeProducto(item.productoBaseId)
  }));
  const totalGeneral = itemsCliente.reduce((acc, item) => acc + item.subtotal, 0);
  const totalesBase = calcularTotalesPedido(totalGeneral, pago);
  const costoEnvioCliente = obtenerCostoEnvioMostrado();
  const totalesCliente = {
    subtotal: totalesBase.subtotal,
    descuento: totalesBase.descuento,
    costo_envio: costoEnvioCliente,
    total: Math.max(0, totalesBase.total + costoEnvioCliente)
  };
  // Mismo criterio que actualizarResumenPago: premio > cupón > descuento por pago.
  const totalMostrado = premioElegido
    ? Math.max(0, totalesCliente.subtotal - fidelidadDescuentoPremio(totalesCliente.subtotal) + costoEnvioCliente)
    : (cuponAplicado
      ? Math.max(0, totalesCliente.subtotal - cuponAplicado.descuento + costoEnvioCliente)
      : totalesCliente.total);
  const premioUsado = premioElegido ? { ...premioElegido } : null;

  pedidoEnviando = true;
  const idempotencyKey = obtenerIdempotencyKeyPedido(huellaPedidoCheckout({
    modalidad: tipoEntrega,
    pagoTipo: pago.tipo,
    cupon: premioUsado ? null : (cuponAplicado ? cuponAplicado.codigo : null),
    premioId: premioUsado ? premioUsado.id : null
  }));
  const botonEnviar = document.getElementById('checkout-btn-enviar');
  if (botonEnviar) {
    botonEnviar.disabled = true;
    botonEnviar.dataset.textoOriginal = botonEnviar.textContent;
    botonEnviar.textContent = 'GUARDANDO PEDIDO...';
  }

  const ventanaWhatsapp = window.open('', '_blank');
  if (ventanaWhatsapp) {
    try { ventanaWhatsapp.opener = null; } catch (error) {}
  }

  let pedidoGuardado = null;
  try {
    await cargarConfigNube();
    const clienteNube = obtenerClienteNube();

    const codigoCuponOriginal = cuponAplicado ? cuponAplicado.codigo : null;
    let codigoCuponConfirmado = codigoCuponOriginal;

    if (!clienteNube) {
      console.warn('Supabase no está configurado. Se continúa con WhatsApp sin registrar el pedido.');
    } else {
      const payloadPedido = {
        p_sucursal_id: cartaActualSucursalId,
        p_modalidad: tipoEntrega === 'Delivery' ? 'delivery' : 'retiro',
        p_cliente_nombre: nombre,
        p_cliente_telefono: telefono,
        p_direccion: direccionTexto || null,
        p_lat: lat,
        p_lng: lng,
        p_metodo_pago: pago.tipo,
        p_zona_envio: null,
        p_notas: notas || null,
        p_items: itemsCarritoParaServidor(),
        p_idempotency_key: idempotencyKey,
        p_cupon: premioUsado ? null : codigoCuponConfirmado,
        p_premio_id: premioUsado ? premioUsado.id : null,
        p_acepta_promos: document.getElementById('cliente-acepta-promos')?.checked ? true : null
      };
      if (prog.programado) payloadPedido.p_programado_para = prog.iso;

      try {
        pedidoGuardado = await crearPedidoConReintento(clienteNube, payloadPedido);
      } catch (error) {
        if (premioUsado && /premio/i.test(String((error && error.message) || ''))) {
          const mensajePremio = String(error.message || 'El premio ya no es válido.');
          try { fidelidadInvalidarCache(); } catch (e) {}
          fidelidadElegirPremio(null);
          fidelidadProgramarConsultaPremios();
          borrarIdempotencyKeyPedido();
          cerrarVentanaPedido(ventanaWhatsapp);
          mostrarAvisoPM(`${mensajePremio} Revisá tu pedido y volvé a enviarlo.`);
          pmTrackErrorCheckout('premio_invalido');
          return;
        } else if (esRechazoPorModalidad(error)) {
          // Modalidad no aceptada: texto del servidor junto al selector, sin WhatsApp
          // "sin registrar" y sin perder el carrito ni la idempotency key.
          cerrarVentanaPedido(ventanaWhatsapp);
          mostrarErrorModalidad(String(error.message || 'Esa modalidad no está disponible.'));
          pmTrackErrorCheckout('modalidad_rechazada');
          refrescarEstados(true);
          return;
        } else if (esRechazoPorHorario(error)) {
          // Horario / fecha: texto del servidor en el checkout, sin WhatsApp "sin registrar"
          // y sin perder el carrito ni la idempotency key.
          cerrarVentanaPedido(ventanaWhatsapp);
          mostrarErrorProgramar(String(error.message || 'No pudimos programar el pedido.'));
          pmTrackErrorCheckout(/cerrado/i.test(String(error.message || '')) ? 'local_cerrado' : 'programacion_invalida');
          refrescarEstados(true);
          return;
        } else if (codigoCuponConfirmado && esRechazoPorCupon(error)) {
          const mensajeCupon = String(error.message || 'El cupón ya no es válido.');
          pmTrackErrorCheckout('cupon_rechazado', { coupon: pmCodigoCupon(codigoCuponConfirmado), motivo_cupon: pmMotivoCupon(mensajeCupon) });
          quitarCuponAplicado();
          mostrarEstadoCupon(pmMotivoCupon(mensajeCupon) === 'ya_usado'
            ? mensajeCuponRechazado(mensajeCupon)
            : `${mensajeCupon} Tu pedido se envía sin el cupón.`, 'error');
          codigoCuponConfirmado = null;

          try {
            const { data: dataReintento, error: errorReintento } = await conTiempoLimite(
              clienteNube.rpc('crear_pedido', { ...payloadPedido, p_cupon: null }),
              10000
            );
            if (errorReintento) throw errorReintento;
            pedidoGuardado = dataReintento;
          } catch (errorReintento) {
            console.warn('No se pudo guardar el pedido tampoco sin cupón. Se continúa con WhatsApp.', errorReintento);
          }
        } else if (esRechazoPorAgotado(error)) {
          const mensajeRechazo = String(error.message || 'El servidor rechazó el pedido.');
          pmTrackErrorCheckout('producto_agotado');
          const productoAgotado = extraerProductoAgotado(mensajeRechazo);
          const avisoRespaldo = cartaDesdeRespaldoLocal
            ? ' La carta que estabas viendo estaba desactualizada.'
            : '';

          if (!productoAgotado) {
            mostrarAvisoPM(`Un producto de tu pedido se agotó.${avisoRespaldo} Quitalo del carrito y volvé a intentar.`);
            cerrarVentanaPedido(ventanaWhatsapp);
            return;
          }

          const continuar = await confirmarAccion({ titulo: 'Producto agotado', mensaje: `"${productoAgotado}" está agotado${/por hoy/i.test(mensajeRechazo) ? ' por hoy' : ''}.${avisoRespaldo}\n\n¿Querés quitarlo del carrito y reintentar sin perder el resto del pedido?`, textoAceptar: 'Quitar y reintentar', textoCancelar: 'Volver' }) === 'aceptar';
          if (!continuar) {
            cerrarVentanaPedido(ventanaWhatsapp);
            return;
          }

          const quitados = quitarProductoAgotadoDelCarrito(productoAgotado);
          refrescarCartaActual();
          cerrarVentanaPedido(ventanaWhatsapp);
          borrarIdempotencyKeyPedido();

          if (quitados > 0) {
            if (CARRITO.length === 0) cerrarModalCheckout();
            else {
              actualizarVistaCarrito();
              renderizarListaCheckout();
            }
            mostrarAvisoPM(`Quitamos "${productoAgotado}" del carrito. Revisá el pedido y volvé a enviarlo.`);
          } else {
            mostrarAvisoPM(`No pudimos quitar "${productoAgotado}" automáticamente. Quitalo manualmente del carrito y volvé a intentar.`);
          }
          return;
        } else if (esRechazoPedido(error)) {
          const mensajeRechazo = String(error.message || 'El servidor rechazó el pedido.');
          pmTrackErrorCheckout(pmMotivoRechazoServidor(error));
          const continuar = await confirmarAccion({ titulo: 'No pudimos registrar el pedido', mensaje: `${mensajeRechazo}. ¿Querés enviarlo igual por WhatsApp?`, textoAceptar: 'Enviar igual', textoCancelar: 'Volver' }) === 'aceptar';
          if (!continuar) {
            cerrarVentanaPedido(ventanaWhatsapp);
            return;
          }
        } else {
          console.warn('No se pudo guardar el pedido en la base. Se continúa con WhatsApp.', error);
          pmTrackErrorCheckout('error_red');
        }
      }
    }

    if (pedidoGuardado) {
      const totalServidor = Number(pedidoGuardado.total) || 0;
      if (totalServidor !== totalMostrado) {
        // El pedido ya está guardado: solo avisamos y seguimos con WhatsApp (nunca dejarlo huérfano).
        mostrarAvisoPM(`El costo final es ${formatearPrecioAR(totalServidor)}.`);
      }
    }

    const itemsGuardados = itemsPedidoDesdeRespuesta(pedidoGuardado);
    const itemsMensaje = itemsGuardados && itemsGuardados.length > 0 ? itemsGuardados : itemsCliente;
    const totalesMensaje = pedidoGuardado
      ? {
          subtotal: Number(pedidoGuardado.subtotal) || 0,
          descuento: Number(pedidoGuardado.descuento) || 0,
          costo_envio: Number(pedidoGuardado.costo_envio) || 0,
          total: Number(pedidoGuardado.total) || 0
        }
      : totalesCliente;
    const numeroOrden = pedidoGuardado && pedidoGuardado.numero_orden
      ? String(pedidoGuardado.numero_orden)
      : '';
    const cuadrasServidor = pedidoGuardado && Number.isFinite(Number(pedidoGuardado.cuadras))
      ? Number(pedidoGuardado.cuadras)
      : (pedidoGuardado && Number.isFinite(Number(pedidoGuardado.envio_cuadras))
          ? Number(pedidoGuardado.envio_cuadras)
          : (envioCotizado && Number.isFinite(Number(envioCotizado.cuadras)) ? Number(envioCotizado.cuadras) : null));

    let programadoMostrar = null;
    if (prog.programado) {
      const dServidor = pedidoGuardado && pedidoGuardado.programado_para
        ? new Date(pedidoGuardado.programado_para)
        : null;
      programadoMostrar = dServidor && !Number.isNaN(dServidor.getTime()) ? dServidor : prog.fecha;
    }

    const mensaje = construirMensajePedido({
      sucursal,
      nombre,
      telefono,
      esDelivery: tipoEntrega === 'Delivery', // misma fuente que p_modalidad
      direccion: direccionTexto,
      lat,
      lng,
      pago,
      notas,
      items: itemsMensaje,
      totales: totalesMensaje,
      numeroOrden,
      fechaPedido: pedidoGuardado && pedidoGuardado.created_at ? new Date(pedidoGuardado.created_at) : new Date(),
      sinRegistrar: !pedidoGuardado,
      cuponAplicadoEnPedido: pedidoGuardado && !premioUsado ? codigoCuponConfirmado : null,
      premioAplicadoEnPedido: pedidoGuardado && premioUsado ? fidelidadDescribirPremio(premioUsado) : null,
      cuponNoAplicado: !pedidoGuardado && !!codigoCuponOriginal,
      programadoPara: programadoMostrar
    });

    const mensajeLimpio = normalizarTextoMensaje(mensaje).normalize('NFC');
    const link = `https://wa.me/${numeroWsp}?text=${encodeURIComponent(mensajeLimpio)}`;

    abrirEnlaceWhatsapp(ventanaWhatsapp, link);

    mostrarPedidoRecibido({
      pedido: pedidoGuardado,
      esFallback: !pedidoGuardado,
      total: totalesMensaje.total,
      modalidad: tipoEntrega,
      premioTexto: pedidoGuardado && premioUsado ? fidelidadDescribirPremio(premioUsado) : '',
      programadoPara: programadoMostrar,
      linkWhatsapp: link
    });

    pmPedidoConfirmado = true;
    if (pedidoGuardado) {
      try {
        const transaccion = numeroOrden || String(pedidoGuardado.id || '');
        const cuponCompra = !premioUsado && codigoCuponConfirmado ? pmCodigoCupon(codigoCuponConfirmado) : undefined;
        const modalidadCompra = tipoEntrega === 'Delivery' ? 'delivery' : 'retiro';
        if (transaccion) {
          pmTrackUnaVez(`purchase|${transaccion}`, 'purchase', {
            transaction_id: transaccion,
            value: totalesMensaje.total,
            currency: 'ARS',
            shipping: totalesMensaje.costo_envio,
            coupon: cuponCompra,
            con_premio: premioUsado ? 'si' : 'no',
            modalidad: modalidadCompra,
            items: pmItemsCarritoGA()
          });
        }
        if (prog.programado) pmTrack('pedido_programado', { modalidad: modalidadCompra, value: totalesMensaje.total });
      } catch (e) {}
      try { fidelidadTrasPedido(); } catch (e) {}
      try { calificarRecordarPedido(pedidoGuardado.id); } catch (e) {}
      try { if (!premioUsado && codigoCuponConfirmado) cartelCuponTrasPedido(codigoCuponConfirmado); } catch (e) {}
      vaciarCarrito({ resetDireccion: true });
      cerrarModalCheckout();
      actualizarVistaCarrito();
      borrarIdempotencyKeyPedido();
      resetearProgramarCheckout();
    }
  } catch (error) {
    console.error('No se pudo abrir WhatsApp con el pedido.', error);
    if (ventanaWhatsapp && !ventanaWhatsapp.closed) {
      try { ventanaWhatsapp.close(); } catch (cerrarError) {}
    }
  } finally {
    if (botonEnviar) {
      botonEnviar.disabled = false;
      botonEnviar.textContent = botonEnviar.dataset.textoOriginal || 'ENVIAR POR WHATSAPP';
      try { actualizarProgramarUI(); } catch (e) {}
    }
    pedidoEnviando = false;
  }
});

/* ===== Categorías Navegación ===== */

function centrarCategoriaHorizActiva(behavior = 'smooth') {
  if (!cartaCategoriasHoriz) return;
  const activa = cartaCategoriasHoriz.querySelector('.carta-categoria-horiz-btn.activa');
  if (!activa) return;

  if (behavior === 'smooth' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    behavior = 'auto';
  }

  const contRect = cartaCategoriasHoriz.getBoundingClientRect();
  const btnRect = activa.getBoundingClientRect();
  const desplazamiento = (btnRect.left - contRect.left) - ((contRect.width - btnRect.width) / 2);
  const destino = Math.max(0, cartaCategoriasHoriz.scrollLeft + desplazamiento);

  if (typeof cartaCategoriasHoriz.scrollTo === 'function') {
    cartaCategoriasHoriz.scrollTo({ left: destino, behavior });
  } else {
    cartaCategoriasHoriz.scrollLeft = destino;
  }
}

function renderCategoriasHoriz() {
  if (!cartaCategoriasHoriz) return;
  cartaCategoriasHoriz.innerHTML = '';

  if (!cartaActualData || !cartaActualData.categorias) return;

  cartaActualData.categorias.forEach((cat, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'carta-categoria-horiz-btn';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', 'false');
    btn.textContent = cat.nombre;
    btn.dataset.idx = String(idx);

    btn.addEventListener('click', () => {
      cartaCategoriasHoriz.querySelectorAll('.carta-categoria-horiz-btn').forEach(b => {
        b.classList.remove('activa');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('activa');
      btn.setAttribute('aria-selected', 'true');
      categoriaActivaIndex = idx;
      renderProductosCategoria(cat);
      const contenedor = document.querySelector('.carta-productos-contenedor');
      if (contenedor) contenedor.scrollTop = 0;
      centrarCategoriaHorizActiva();
    });

    btn.addEventListener('keydown', (e) => {
      const botones = Array.from(cartaCategoriasHoriz.querySelectorAll('.carta-categoria-horiz-btn'));
      const posicion = botones.indexOf(btn);
      let destino = null;

      if (e.key === 'ArrowRight') destino = botones[(posicion + 1) % botones.length];
      if (e.key === 'ArrowLeft') destino = botones[(posicion - 1 + botones.length) % botones.length];
      if (e.key === 'Home') destino = botones[0];
      if (e.key === 'End') destino = botones[botones.length - 1];

      if (destino) {
        e.preventDefault();
        destino.click();
        destino.focus();
      }
    });

    cartaCategoriasHoriz.appendChild(btn);
  });

  if (categoriaActivaIndex >= 0 && cartaCategoriasHoriz.children[categoriaActivaIndex]) {
    const activa = cartaCategoriasHoriz.children[categoriaActivaIndex];
    activa.classList.add('activa');
    activa.setAttribute('aria-selected', 'true');
    requestAnimationFrame(() => centrarCategoriaHorizActiva('auto'));
  }
}

const CATEGORIA_FONDO = {
  promo: 'assets/categoria-delivery.webp',
  burger: 'assets/menu-hamburguesas.webp',
  pizza: 'assets/menu-pizzas.webp',
  lomo: 'assets/menu-lomitos.webp',
  milanesa: 'assets/menu-milanesas.webp',
  barroluco: 'assets/menu-barrolucos.webp',
  bebida: 'assets/bebidas.jpg'
};

function getFondoCategoria(cat) {
  const id = (cat.id || '').toLowerCase();
  const foto = typeof cat.foto === 'string' ? cat.foto.trim() : '';
  if (esRutaImagenSegura(foto)) return foto;
  if (CATEGORIA_FONDO[id]) return CATEGORIA_FONDO[id];
  return 'assets/logo.webp';
}

function obtenerTipoOfertaCategoria(cat) {
  let tipo = null;
  const productos = Array.isArray(cat.productos) ? cat.productos : [];

  productos.forEach(prod => {
    if (!productoTieneOferta(prod)) return;
    const tipoProd = obtenerTipoOfertaProducto(prod);
    if (tipoProd === 'semana') {
      if (tipo !== 'dia') tipo = 'semana';
    } else {
      tipo = 'dia';
    }
  });

  return tipo;
}

function renderCategoriasVertical() {
  if (!cartaListaCategoriasVertical) return;
  cartaListaCategoriasVertical.innerHTML = '';
  firmaCartaPintada = firmaCarta(CARTAS_UNIFICADAS); // todo pintado completo pasa por acá

  if (!cartaActualData || !cartaActualData.categorias || cartaActualData.categorias.length === 0) {
    return;
  }

  cartaActualData.categorias.forEach((cat, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'carta-categoria-card-fondo';
    const fondo = getFondoCategoria(cat);
    btn.style.setProperty('--cat-fondo', `url('${fondo}')`);

    const tipoOfertas = obtenerTipoOfertaCategoria(cat);
    if (tipoOfertas) {
      btn.classList.add('tiene-ofertas', `tiene-ofertas-${tipoOfertas}`);
    }

    btn.innerHTML = `
      <div class="carta-categoria-card-fondo-overlay"></div>
      ${tipoOfertas ? `
        <span class="carta-categoria-oferta-badge carta-categoria-oferta-badge-${tipoOfertas}">
          🔥 ¡OFERTAS!
        </span>` : ''}
      <div class="carta-categoria-card-fondo-contenido">
        <span class="carta-categoria-card-fondo-nombre">${PM.escaparHtml(cat.nombre)}</span>
      </div>
      <span class="carta-categoria-card-fondo-flecha">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </span>
    `;

    btn.addEventListener('click', () => {
      categoriaActivaIndex = idx;
      renderCategoriasHoriz();
      renderProductosCategoria(cat);
      mostrarEtapaProductos();
      const contenedor = document.querySelector('.carta-productos-contenedor');
      if (contenedor) contenedor.scrollTop = 0;
      requestAnimationFrame(() => centrarCategoriaHorizActiva('auto'));
    });

    cartaListaCategoriasVertical.appendChild(btn);
  });
}

async function abrirCartaDosEtapas(idPedido) {
  const sucursalId = sucursalOperativaId(idPedido);
  const sucursal = SUCURSALES[sucursalId];
  if (!sucursal) return;

  const cambiaDeSucursal = !!cartaActualSucursalId && cartaActualSucursalId !== sucursalId;
  if (cambiaDeSucursal && CARRITO.length > 0) {
    const sucursalAnterior = SUCURSALES[cartaActualSucursalId];
    const nombreAnterior = sucursalAnterior ? sucursalAnterior.nombre : 'otra sucursal';
    const decision = await confirmarAccion({
      titulo: 'Cambiar de sucursal',
      mensaje: `Tu carrito tiene productos de ${nombreAnterior}. Para pedir en ${sucursal.nombre} tenés que vaciarlo y empezar de nuevo.`,
      textoAceptar: 'Vaciar y cambiar',
      textoCancelar: 'Cancelar'
    });
    if (decision !== 'aceptar') {
      if (cartaAbierta && cartaActualSucursalId) {
        try { history.replaceState(null, '', `#carta-${cartaActualSucursalId}`); } catch (e) {}
      }
      return;
    }
    vaciarCarrito({ resetDireccion: true });
  } else if (cambiaDeSucursal) {
    resetearDireccionCheckout();
  }

  fidelidadBorrarVolver(); // abrir cualquier carta borra el "volver"
  try { fidelidadActualizarVolver(); } catch (e) {}
  ultimoFoco = document.activeElement;
  trackearClicCarta('ver_carta', sucursalId, sucursal.nombre, {});
  if (cambiaDeSucursal) pmModalidadElegida = null;
  pmTrackUnaVez(`select_sucursal|${sucursalId}`, 'select_sucursal', { sucursal_id: sucursalId });

  const retomaCarrito = CARRITO.length > 0 && cartaActualSucursalId === sucursalId;
  const modalidadRetomada = retomaCarrito ? cartaModalidadSeleccionada : null;

  await cargarConfiguracionApp();
  const cargaCarta = await cargarCartaPorSucursal(sucursalId);
  if (!cargaCarta) await cargarCartasEnSegundoPlano();
  cartaActualSucursalId = sucursalId;
  cartaModalidadSeleccionada = modoCartaForzado || modalidadRetomada;
  actualizarAvisoPrivacidad();
  programarCotizacionEnvio();

  if (modoCartaForzado === 'mesa') {
    CARRITO = [];
    resetearDireccionCheckout();
  }

  const categoriasConProds = obtenerCategoriasYSusProductosPorSucursal(sucursalId);
  cartaActualData = { categorias: categoriasConProds };

  if (cartaTituloSucursalEl) {
    cartaTituloSucursalEl.textContent = sucursal.tituloCarta || sucursal.nombre;
  }
  actualizarVistaEstadoCarta();
  refrescarEstados(false);

  cartaRequiereModalidad = !!sucursal.requiereModalidad;
  aplicarModoVisualizacionCarta();

  categoriaActivaIndex = -1;
  if (cartaProductosLista) cartaProductosLista.innerHTML = '';
  if (cartaTituloCategoriaActiva) cartaTituloCategoriaActiva.textContent = '';

  const navCat = document.querySelector('.carta-navegacion-categorias');
  if (navCat) navCat.style.display = 'none';

  if (cartaRequiereModalidad && !cartaModalidadSeleccionada) {
    if (cartaEtapaCategorias) cartaEtapaCategorias.classList.remove('carta-etapa-activa');
    if (cartaEtapaProductos) cartaEtapaProductos.classList.remove('carta-etapa-activa');
    mostrarEtapaModalidad();
    if (cartaListaCategoriasVertical) cartaListaCategoriasVertical.innerHTML = '';
    precargarFotosCategorias(sucursalId, categoriasConProds);
  } else {
    mostrarEtapaCategorias();
    renderCategoriasVertical();
  }

  abrirCartaUI();
  try { history.pushState(null, '', `#carta-${sucursalId}`); } catch (e) {}
}

async function retomarPedidoGlobal() {
  const sucursalId = cartaActualSucursalId;
  if (!cartaPermitePedidos() || !CARRITO.length || !sucursalId || !SUCURSALES[sucursalId]) return;
  await abrirCartaDosEtapas(sucursalId);
  if (cartaAbierta && (!cartaRequiereModalidad || cartaModalidadSeleccionada)) abrirModalCheckout();
}

async function abrirCartaPorSucursal(sucursalId, cartaIdForzado = null) {
  return abrirCartaDosEtapas(sucursalId);
}

function abrirDesdeHash() {
  const hash = window.location.hash;
  if (!hash) return;
  const rest = hash.replace(/^#carta-/, '');
  if (!rest) return;
  const sucIds = Object.keys(SUCURSALES || {});
  let sucursalId = null;
  for (let i = 0; i < sucIds.length; i++) {
    const sid = sucIds[i];
    if (rest === sid || rest.startsWith(sid + '-')) {
      sucursalId = sid;
      break;
    }
  }
  if (!sucursalId || !SUCURSALES[sucursalId]) return;
  // Link viejo #carta-<cerrada>: se reescribe para no dejarlo en el historial.
  const operativa = sucursalOperativaId(sucursalId);
  if (operativa !== sucursalId) {
    try { history.replaceState(null, '', `#carta-${operativa}`); } catch (e) {}
    sucursalId = operativa;
  }
  cargarCartasEnSegundoPlano().then(() => {
    abrirCartaPorSucursal(sucursalId);
  }).catch((e) => console.warn('No se pudo abrir la carta por sucursal.', e));
}

document.addEventListener('click', (e) => {
  const cerrarBtn = e.target.closest('[data-carta-cerrar], #carta-cerrar, .carta-cerrar');
  if (cerrarBtn) {
    e.preventDefault();
    e.stopPropagation();
    solicitarCerrarCarta(e);
    return;
  }

  const btn = e.target.closest('[data-accion="ver-carta"]');
  if (btn) {
    const sid = btn.getAttribute('data-sucursal-id');
    if (sid) {
      e.preventDefault();
      e.stopPropagation();
      abrirCartaPorSucursal(sid);
      return;
    }
  }

  const modalidadBtn = e.target.closest('[data-modalidad]');
  const sucursalActual = cartaActualSucursalId ? SUCURSALES[cartaActualSucursalId] : null;
  if (modalidadBtn && sucursalActual && sucursalActual.requiereModalidad) {
    const mod = modalidadBtn.getAttribute('data-modalidad');
    if (mod === 'mesa' || mod === 'delivery_takeaway' || mod === 'delivery' || mod === 'takeaway') {
      const modoElegido = (mod === 'delivery' || mod === 'takeaway') ? 'delivery_takeaway' : mod;
      if (modoElegido === 'mesa' && CARRITO.length > 0) {
        CARRITO = [];
        resetearDireccionCheckout();
      }
      cartaModalidadSeleccionada = modoElegido;
      recalcularPreciosCarrito();
      aplicarModoVisualizacionCarta();
      const navCat2 = document.querySelector('.carta-navegacion-categorias');
      if (navCat2) navCat2.style.display = 'flex';
      mostrarEtapaCategorias();
      if (cartaListaCategoriasVertical) cartaListaCategoriasVertical.innerHTML = '';
      // Las categorías visibles dependen de la modalidad.
      cartaActualData = { categorias: obtenerCategoriasYSusProductosPorSucursal(cartaActualSucursalId) };
      renderCategoriasVertical();
      if (cartaProductosLista) cartaProductosLista.innerHTML = '';
      if (cartaTituloCategoriaActiva) cartaTituloCategoriaActiva.textContent = '';
      categoriaActivaIndex = -1;
      return;
    }
  }
}, true);

if (cartaCerrar) {
  cartaCerrar.addEventListener('mousedown', (e) => { e.preventDefault(); });
}
if (cartaOverlay) cartaOverlay.addEventListener('click', solicitarCerrarCarta);

document.getElementById('acceso-carrito-global')?.addEventListener('click', retomarPedidoGlobal);
document.getElementById('acceso-carrito-global')?.addEventListener('focus', mostrarAccesoCarrito);
document.getElementById('confirmacion-aceptar')?.addEventListener('click', () => resolverConfirmacion('aceptar'));
document.getElementById('confirmacion-cancelar')?.addEventListener('click', () => resolverConfirmacion('cancelar'));
document.getElementById('confirmacion-cerrar')?.addEventListener('click', () => resolverConfirmacion(null));
document.getElementById('confirmacion-overlay')?.addEventListener('click', () => resolverConfirmacion(null));

function volverDesdeCategorias() {
  if (cartaRequiereModalidad) {
    const navCatBack = document.querySelector('.carta-navegacion-categorias');
    if (navCatBack) navCatBack.style.display = 'none';
    mostrarEtapaModalidad();
    cartaModalidadSeleccionada = null;
    aplicarModoVisualizacionCarta();
    if (cartaListaCategoriasVertical) cartaListaCategoriasVertical.innerHTML = '';
    if (cartaProductosLista) cartaProductosLista.innerHTML = '';
    return;
  }
  mostrarEtapaCategorias();
}

if (cartaVolverCategorias) {
  cartaVolverCategorias.addEventListener('click', () => {
    if (cartaEtapaProductos && cartaEtapaProductos.classList.contains('carta-etapa-activa')) {
      mostrarEtapaCategorias();
      return;
    }
    volverDesdeCategorias();
  });
}

if (cartaVolverModalidad) {
  cartaVolverModalidad.addEventListener('click', () => {
    volverDesdeCategorias();
  });
}

document.addEventListener('keydown', (e) => {
  const pedidoRecibido = document.getElementById('pedido-recibido');
  if (pedidoRecibido && !pedidoRecibido.hidden) {
    if (e.key === 'Escape') {
      e.preventDefault();
      return;
    }
    if (e.key === 'Tab') {
      const focusables = Array.from(pedidoRecibido.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )).filter(elementoEnfocableVisible);
      if (!focusables.length) {
        e.preventDefault();
        try { pedidoRecibido.focus({ preventScroll: true }); } catch (error) {}
        return;
      }
      const primero = focusables[0];
      const ultimo = focusables[focusables.length - 1];
      const activo = document.activeElement;
      if (e.shiftKey && (activo === primero || !pedidoRecibido.contains(activo))) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && (activo === ultimo || !pedidoRecibido.contains(activo))) {
        e.preventDefault();
        primero.focus();
      }
      return;
    }
    return;
  }

  if (e.key !== 'Escape') return;

  if (confirmacionResolver) {
    resolverConfirmacion(null);
    return;
  }

  const mapaFullscreen = document.getElementById('modal-mapa-fullscreen');
  if (mapaFullscreen && !mapaFullscreen.hidden) {
    cerrarMapaSinConfirmar();
    return;
  }

  const panelAdicionales = document.getElementById('modal-adicionales');
  if (panelAdicionales && !panelAdicionales.hidden) {
    cerrarModalPersonalizacion();
    return;
  }

  const panelCheckout = document.getElementById('checkout-panel');
  if (panelCheckout && !panelCheckout.hidden) {
    cerrarModalCheckout();
    return;
  }

  solicitarCerrarCarta();
});

function cerrarMapaSinConfirmar() {
  const mapa = document.getElementById('modal-mapa-fullscreen');
  if (mapa) mapa.hidden = true;
  mapaModoManual = false;
  fullMapaInicializando = false;
}

/* ===== "Atrás" del celular: cierra la capa de arriba =====
 * Cada panel abierto suma una entrada al historial (misma URL). Se observa el DOM, así
 * vale para cualquier forma de abrir o cerrar (X, fondo, Escape o el propio pedido).
 * De abajo hacia arriba. `abierto` lee la clase o el hidden; no se toca el carrito. */
const PM_CAPAS = [
  { id: 'checkout-panel', cerrar: () => cerrarModalCheckout() },
  { id: 'modal-adicionales', cerrar: () => cerrarModalPersonalizacion() },
  { id: 'pedido-recibido', cerrar: () => { cerrarPedidoRecibido(); cerrarModalCheckout(); } },
  { id: 'calificar-panel', cerrar: () => calificarCerrarPanel() },
  { id: 'modal-mapa-fullscreen', porHidden: true, cerrar: () => cerrarMapaSinConfirmar() },
  { id: 'confirmacion-panel', cerrar: () => resolverConfirmacion(null) }
];
let pmVolviendo = false;
let pmCapasPendiente = 0;

function pmCapasAbiertas() {
  return PM_CAPAS.filter((capa) => {
    const el = document.getElementById(capa.id);
    return !!el && (capa.porHidden ? !el.hidden : el.classList.contains('abierto'));
  });
}

function pmProfundidadHistorial() {
  return (history.state && history.state.pmCapa) || 0;
}

// Iguala el historial a la cantidad de capas abiertas.
function pmSincronizarCapas() {
  pmCapasPendiente = 0;
  if (pmVolviendo) return; // se vuelve a llamar al llegar el popstate
  const abiertas = pmCapasAbiertas().length;
  let actual = pmProfundidadHistorial();
  if (abiertas > actual) {
    while (actual < abiertas) history.pushState({ pmCapa: ++actual }, '');
  } else if (abiertas < actual) {
    pmVolviendo = true;
    history.go(abiertas - actual);
  }
}

function pmProgramarSincronizacion() {
  if (!pmCapasPendiente) pmCapasPendiente = setTimeout(pmSincronizarCapas, 0);
}

window.addEventListener('popstate', () => {
  if (pmVolviendo) {
    pmVolviendo = false;
    // La carta se cerró con una capa abierta: la entrada a la que se volvió todavía tiene #carta.
    if (!cartaAbierta && /^#carta-/.test(location.hash)) {
      history.replaceState(history.state, '', location.pathname + location.search);
    }
    pmProgramarSincronizacion();
    return;
  }
  // "Atrás" del usuario: se cierran las capas de arriba que sobran.
  const abiertas = pmCapasAbiertas();
  abiertas.slice(pmProfundidadHistorial()).reverse().forEach((capa) => capa.cerrar());
});

(() => {
  if (pmProfundidadHistorial()) history.replaceState(null, ''); // recarga con un panel abierto
  const observador = new MutationObserver(pmProgramarSincronizacion);
  PM_CAPAS.forEach((capa) => {
    const el = document.getElementById(capa.id);
    if (el) observador.observe(el, { attributes: true, attributeFilter: ['class', 'hidden'] });
  });
})();

window.addEventListener('hashchange', () => {
  if (cartaCerrandoProgramaticamente) return;
  if (!window.location.hash) {
    if (cartaAbierta) {
      if (cartaActualSucursalId) {
        try { history.replaceState(null, '', `#carta-${cartaActualSucursalId}`); } catch (e) {}
      }
      solicitarCerrarCarta();
    }
    return;
  }
  abrirDesdeHash();
});

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', precargarCartas);
} else {
  precargarCartas();
}
programarRefrescoCarta();

/* ===== Fidelidad (3D-2): tarjeta, registro, progreso y premios ===== */
// Todo lo que cuente plata (descuento, premio, canje) lo resuelve el servidor:
// acá solo se muestra y se manda p_premio_id / p_acepta_promos a crear_pedido.

const FIDELIDAD_CACHE_MS = 5 * 60 * 1000;
const FIDELIDAD_CLAVE_LOCAL = 'pm_fidelidad_cliente';
const FIDELIDAD_MSG_ERROR = 'No pudimos consultar tus datos ahora. Probá de nuevo en unos minutos.';
const FIDELIDAD_MSG_PROGRESO = 'No pudimos cargar tu progreso ahora';
const FIDELIDAD_CLAVE_CACHE = 'pm_fidelidad_cache';
const FIDELIDAD_ENFRIAMIENTO_MS = 2 * 60 * 1000;
let fidelidadCache = { telefono: '', progreso: null, progresoEn: 0, premios: null, premiosEn: 0, progresoFalloHasta: 0, premiosFalloHasta: 0 };
// Consultas en curso compartidas: { progreso: {tel, promesa}, premios: {tel, promesa} }.
const fidelidadEnCurso = { progreso: null, premios: null };
let fidelidadVista = 'invitacion'; // invitacion (entrada) | form | progreso
let fidelidadOcupada = false;
let fidelidadActualizarBloqueadoHasta = 0;

function fidelidadEl(id) {
  return document.getElementById(id);
}

// Devuelve el teléfono de 10 dígitos o '' si no es válido.
function fidelidadTelefonoDigitos(valor) {
  return normalizarTelefonoAR(valor) || '';
}

function fidelidadLeerCliente() {
  try {
    const crudo = window.localStorage.getItem(FIDELIDAD_CLAVE_LOCAL);
    if (!crudo) return null;
    const dato = JSON.parse(crudo);
    const telefono = fidelidadTelefonoDigitos(dato && dato.telefono);
    if (!telefono) return null;
    // Migra al formato nuevo (10 dígitos) si lo guardado estaba en otro formato.
    if (dato && dato.telefono !== telefono) {
      try { window.localStorage.setItem(FIDELIDAD_CLAVE_LOCAL, JSON.stringify({ ...dato, telefono })); } catch (e) {}
    }
    return {
      nombre: String((dato && dato.nombre) || '').slice(0, 60),
      apellido: String((dato && dato.apellido) || '').slice(0, 60),
      telefono
    };
  } catch (error) {
    return null;
  }
}

function fidelidadGuardarCliente(cliente) {
  try { window.localStorage.setItem(FIDELIDAD_CLAVE_LOCAL, JSON.stringify(cliente)); } catch (error) {}
}

function fidelidadOlvidarCliente() {
  try { window.localStorage.removeItem(FIDELIDAD_CLAVE_LOCAL); } catch (error) {}
}

function fidelidadInvalidarCache() {
  fidelidadCache = { telefono: '', progreso: null, progresoEn: 0, premios: null, premiosEn: 0, progresoFalloHasta: 0, premiosFalloHasta: 0 };
  try { window.sessionStorage.removeItem(FIDELIDAD_CLAVE_CACHE); } catch (e) {}
}

// Valida lo mínimo para dibujar; si algo no cierra, el programa queda oculto.
function fidelidadNormalizarConfig(valor) {
  try {
    if (!valor || typeof valor !== 'object' || valor.activo !== true) return null;
    const ciclo = Number(valor.ciclo);
    if (!Number.isInteger(ciclo) || ciclo < 1 || ciclo > 1000) return null;
    const minimo = Number(valor.pedido_minimo);
    if (!Number.isFinite(minimo) || minimo < 0) return null;
    if (!Array.isArray(valor.niveles) || valor.niveles.length < 1) return null;
    const niveles = [];
    for (const nivel of valor.niveles) {
      const en = Number(nivel && nivel.en);
      if (!Number.isInteger(en) || en < 1 || en > ciclo) return null;
      if (nivel.tipo !== 'descuento_porcentaje' && nivel.tipo !== 'producto_gratis') return null;
      // producto_id y dias_vencimiento solo se usan para los textos (el servidor decide los premios).
      const dias = Number(nivel.dias_vencimiento);
      niveles.push({
        en, tipo: nivel.tipo, valor: Number(nivel.valor) || 0,
        productoId: typeof nivel.producto_id === 'string' ? nivel.producto_id : '',
        dias: Number.isInteger(dias) && dias > 0 ? dias : 0
      });
    }
    niveles.sort((a, b) => a.en - b.en);
    return { ciclo, pedidoMinimo: minimo, niveles };
  } catch (error) {
    return null;
  }
}

function fidelidadCargarConfig() {
  if (fidelidadConfig) return Promise.resolve(fidelidadConfig);
  if (fidelidadConfigPromesa) return fidelidadConfigPromesa;

  fidelidadConfigPromesa = (async () => {
    try {
      await cargarConfigNube();
      const clienteNube = obtenerClienteNube();
      if (!clienteNube) return null;
      const { data, error } = await conTiempoLimite(
        clienteNube.from('config_negocio').select('valor').eq('clave', 'fidelidad').maybeSingle(),
        6000
      );
      if (error || !data) return null;
      return fidelidadNormalizarConfig(data.valor);
    } catch (error) {
      return null;
    }
  })().then((config) => {
    fidelidadConfigPromesa = null;
    if (config) fidelidadConfig = config;
    return config;
  });

  return fidelidadConfigPromesa;
}

function fidelidadFormatearVencimiento(valor) {
  const fecha = new Date(valor);
  if (Number.isNaN(fecha.getTime())) return '';
  return fecha.toLocaleDateString('es-AR', {
    timeZone: 'America/Argentina/Buenos_Aires', day: '2-digit', month: '2-digit', year: 'numeric'
  });
}

function fidelidadDescribirPremio(premio) {
  if (!premio) return 'Premio';
  if (premio.tipo === 'producto_gratis') {
    return `${String(premio.producto_nombre || 'Producto')} gratis`;
  }
  return `${Number(premio.valor) || 0}% de descuento`;
}

function fidelidadDescribirProximo(proximo) {
  if (!proximo) return '';
  if (proximo.tipo === 'producto_gratis') return `${String(proximo.producto || 'un producto')} gratis`;
  return `${Number(proximo.valor) || 0}% de descuento`;
}

// Medios puntos (031): el servidor manda medios_en_ciclo y faltan_medios (enteros).
// Acá solo se leen y se formatean; el cálculo de puntos es del servidor.
function fidelidadMedios(progreso) {
  const m = Number(progreso && progreso.medios_en_ciclo);
  if (Number.isFinite(m)) return m;
  return Math.round((Number(progreso && progreso.pedidos_en_ciclo) || 0) * 2); // caché vieja
}

function fidelidadFaltanMedios(progreso) {
  const m = Number(progreso && progreso.faltan_medios);
  if (Number.isFinite(m)) return m;
  const f = Number(progreso && progreso.faltan_para_proximo);
  return Number.isFinite(f) ? Math.round(f * 2) : NaN; // caché vieja
}

// 9 medios -> "4,5"; 8 medios -> "4".
function fidelidadTextoPuntos(medios) {
  const n = (Number(medios) || 0) / 2;
  return Number.isInteger(n) ? String(n) : String(n).replace('.', ',');
}

// Frase de lo que falta para el próximo premio, en medios puntos.
function fidelidadDibujarFraseFaltan(el, faltanMedios, premio) {
  const cifra = document.createElement('strong');
  if (faltanMedios === 1) {
    cifra.textContent = 'medio punto';
    el.replaceChildren('Te falta ', cifra, ` para tu ${premio}`);
  } else if (faltanMedios === 2) {
    cifra.textContent = 'próximo pedido';
    el.replaceChildren('Tu ', cifra, ` te da ${premio}`);
  } else {
    cifra.textContent = `${fidelidadTextoPuntos(faltanMedios)} pedidos`;
    el.replaceChildren('Te faltan ', cifra, ` para tu ${premio}`);
  }
}

// URL de la foto del premio: la de la carta según el producto_id de la config ('' si no hay).
function fidelidadFotoPremio(nivel) {
  try {
    const prod = nivel && nivel.productoId && CARTAS_UNIFICADAS && Array.isArray(CARTAS_UNIFICADAS.productos)
      ? CARTAS_UNIFICADAS.productos.find((p) => p.id === nivel.productoId) : null;
    return prod ? PM.urlImagenSegura(prod.foto, '') : '';
  } catch (e) { return ''; }
}

// Foto del premio en el bloque de la página.
function fidelidadDibujarFotoPremio(nivel, nombre) {
  const img = fidelidadEl('fidelidad-inv-foto');
  if (!img) return;
  const foto = fidelidadFotoPremio(nivel);
  if (!foto) {
    img.hidden = true;
    img.removeAttribute('src');
    return;
  }
  img.onerror = () => { img.hidden = true; };
  if (img.getAttribute('src') !== foto) img.src = foto;
  img.alt = nombre ? `${nombre}, tu premio` : 'Producto del premio';
  img.hidden = false;
}

// Invitación del bloque de la página para un cliente nuevo: qué se gana y cómo (todo sale de la config).
function fidelidadDibujarInvitacion(config) {
  const titulo = fidelidadEl('fidelidad-inv-titulo');
  const sellos = fidelidadEl('fidelidad-inv-sellos');
  const lineas = fidelidadEl('fidelidad-inv-lineas');
  const gratis = config.niveles.find((n) => n.tipo === 'producto_gratis');
  const nombre = fidelidadNombreProductoPremio(gratis);
  if (titulo) titulo.textContent = gratis && nombre ? `Tu ${gratis.en}º pedido: ${nombre} gratis` : 'Sumá pedidos y ganá premios';
  fidelidadDibujarFotoPremio(gratis, nombre);
  if (!sellos || !lineas) return;

  // La tarjeta se redibuja seguido (abrir la carta, cambiar de etapa): los sellos y las líneas
  // solo se rearman si cambió la config, para no reiniciar lo que ya se mostró.
  const firma = JSON.stringify([config.ciclo, config.pedidoMinimo, config.niveles, nombre]);
  if (sellos.dataset.firma === firma) return;
  sellos.dataset.firma = firma;

  if (config.ciclo <= 24) fidelidadLlenarSellos(sellos, config, 0);
  else sellos.textContent = '';
  sellos.hidden = config.ciclo > 24;

  // Vista estática: tres líneas. El mínimo, la vigencia y el reinicio van fijos en la letra chica.
  const items = ['Cada pedido suma un sello',
    ...config.niveles.map((n) => `${n.en}º: ${fidelidadTextoPremioNivel(n)}`)];
  lineas.textContent = '';
  items.forEach((texto) => {
    const li = document.createElement('li');
    li.textContent = texto;
    lineas.appendChild(li);
  });
  const letra = fidelidadEl('fidelidad-inv-letra');
  if (letra) letra.textContent = fidelidadTextoCondiciones(config);
  fidelidadPrepararAnimacion(config);
}

/* Presentación animada de la vista de entrada (la ven todos): los sellos se encienden de a uno
   (dorado suave, no son sellos ganados) y un solo cartel cuenta los premios. Se repite en loop y
   se pausa fuera de pantalla. Con prefers-reduced-motion, directo la vista estática. */
const FIDELIDAD_MS = { antes: 800, intermedio: 2500, rapido: 350, final: 3000, reinicio: 900 };
const fidelidadLoop = { config: null, paso: 0, timer: null, observer: null, visible: false };

// Frase del cartel: con premio alcanzado, la del nivel; antes, la genérica. Sin innerHTML.
function fidelidadEscribirCartel(nivel) {
  const cartel = fidelidadEl('fidelidad-inv-cartel');
  if (!cartel) return;
  const fuerte = (texto) => { const b = document.createElement('strong'); b.textContent = texto; return b; };
  let partes = ['Cada pedido suma un sello'];
  if (nivel && nivel.tipo === 'producto_gratis') {
    const nombre = fidelidadNombreProductoPremio(nivel) || 'premio';
    partes = [`Al ${nivel.en}º pedido te `, fuerte('REGALAMOS'), /burger$/i.test(nombre) ? ' una ' : ' ', fuerte(nombre.toUpperCase())];
  } else if (nivel) {
    partes = [`Al ${nivel.en}º pedido `, fuerte('GANÁS'), ` ${nivel.valor}% de descuento`];
  }
  const span = document.createElement('span');
  span.append(...partes);
  // Solo se reescribe si cambia: en los sellos rápidos la frase queda quieta.
  if (cartel.textContent !== span.textContent) cartel.replaceChildren(span);
}

function fidelidadEncenderHasta(cantidad) {
  fidelidadEl('fidelidad-inv-sellos')?.querySelectorAll('.fidelidad-sello').forEach((sello, i) => {
    sello.classList.toggle('encendido', i < cantidad);
  });
}

// Cartel animado (o frase fija de un sello) vs. las tres líneas. Las líneas quedan para lectores de pantalla.
function fidelidadMostrarCartel(conCartel) {
  const cartel = fidelidadEl('fidelidad-inv-cartel');
  if (cartel) cartel.hidden = !conCartel;
  fidelidadEl('fidelidad-inv-lineas')?.classList.toggle('solo-lectores', conCartel);
}

// Paso 0..ciclo-1 = sello 1..ciclo; paso = ciclo es la pausa de reinicio (sellos vacíos).
function fidelidadCorrerPaso() {
  const { config, paso } = fidelidadLoop;
  clearTimeout(fidelidadLoop.timer);
  if (!config || !fidelidadLoop.visible) return;
  let ms = FIDELIDAD_MS.reinicio;
  if (paso >= config.ciclo) {
    fidelidadEncenderHasta(0);
  } else {
    const sello = paso + 1;
    const alcanzados = config.niveles.filter((n) => n.en <= sello);
    const enPremio = config.niveles.find((n) => n.en === sello);
    fidelidadEncenderHasta(sello);
    fidelidadEscribirCartel(alcanzados[alcanzados.length - 1] || null);
    if (enPremio) ms = enPremio === config.niveles[config.niveles.length - 1] ? FIDELIDAD_MS.final : FIDELIDAD_MS.intermedio;
    else ms = alcanzados.length ? FIDELIDAD_MS.rapido : FIDELIDAD_MS.antes;
  }
  fidelidadLoop.timer = setTimeout(() => {
    fidelidadLoop.paso = paso >= config.ciclo ? 0 : paso + 1;
    fidelidadCorrerPaso();
  }, ms);
}

// Vista estática (solo sin animación): sellos en dorado suave y las tres líneas.
function fidelidadVistaEstatica() {
  fidelidadEncenderHasta(fidelidadLoop.config ? fidelidadLoop.config.ciclo : 0);
  fidelidadMostrarCartel(false);
}

function fidelidadPrepararAnimacion(config) {
  const sellos = fidelidadEl('fidelidad-inv-sellos');
  clearTimeout(fidelidadLoop.timer);
  if (fidelidadLoop.observer) fidelidadLoop.observer.disconnect();
  Object.assign(fidelidadLoop, { config, paso: 0, visible: false });
  const reducido = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (!sellos || sellos.hidden || reducido
      || typeof window.IntersectionObserver !== 'function') {
    fidelidadVistaEstatica();
    return;
  }
  fidelidadEncenderHasta(0);
  fidelidadEscribirCartel(null);
  fidelidadMostrarCartel(true);
  // Corre solo con la tarjeta en pantalla; al volver a verse retoma donde estaba.
  fidelidadLoop.observer = new IntersectionObserver((entradas) => {
    const ultima = entradas[entradas.length - 1];
    const visible = ultima.isIntersecting && ultima.intersectionRatio >= 0.45; // margen por redondeos
    if (visible === fidelidadLoop.visible) return;
    fidelidadLoop.visible = visible;
    if (visible) fidelidadCorrerPaso();
    else clearTimeout(fidelidadLoop.timer);
  }, { threshold: [0, 0.5] });
  fidelidadLoop.observer.observe(sellos);
}

// Letra chica: mínimo, vigencia y reinicio.
function fidelidadTextoCondiciones(config) {
  const dias = Array.from(new Set(config.niveles.map((n) => n.dias).filter((d) => d > 0)));
  return [`Pedidos desde ${formatearPrecioAR(config.pedidoMinimo)}`,
    dias.length === 1 ? `premios válidos ${dias[0]} días` : 'premios con vencimiento',
    `se reinicia cada ${config.ciclo} pedidos`].join(' · ');
}

// Foto chica del premio y condiciones en la vista de progreso.
function fidelidadDibujarExtrasProgreso(config) {
  const img = fidelidadEl('fidelidad-prog-foto');
  const letra = fidelidadEl('fidelidad-prog-letra');
  const gratis = config && config.niveles.find((n) => n.tipo === 'producto_gratis');
  const foto = gratis ? fidelidadFotoPremio(gratis) : '';
  if (img) {
    img.hidden = !foto;
    img.onerror = () => { img.hidden = true; };
    if (!foto) img.removeAttribute('src');
    else if (img.getAttribute('src') !== foto) img.src = foto;
  }
  if (letra) letra.textContent = config ? fidelidadTextoCondiciones(config) : '';
}

// "30% de descuento" / "Cheeseburger gratis", según la config.
function fidelidadTextoPremioNivel(nivel) {
  if (nivel.tipo !== 'producto_gratis') return `${nivel.valor}% de descuento`;
  return `${fidelidadNombreProductoPremio(nivel) || 'Un producto'} gratis`;
}

// Mensajes dentro de la tarjeta: informativo (por defecto), de éxito (esOk) o de error.
function fidelidadMostrarEstado(texto, esError, esOk) {
  const el = fidelidadEl('fidelidad-estado');
  if (!el) return;
  el.textContent = texto || '';
  el.hidden = !texto;
  el.classList.toggle('es-error', !!esError);
  el.classList.toggle('es-ok', !esError && !!esOk);
}

function fidelidadMostrarVista(vista) {
  fidelidadVista = vista;
  const inv = fidelidadEl('fidelidad-vista-invitacion');
  const form = fidelidadEl('fidelidad-form');
  const prog = fidelidadEl('fidelidad-vista-progreso');
  if (inv) inv.hidden = vista !== 'invitacion';
  if (form) form.hidden = vista !== 'form';
  if (prog) prog.hidden = vista !== 'progreso';
  const ver = fidelidadEl('fidelidad-btn-ver');
  if (ver && vista === 'invitacion') ver.textContent = fidelidadLeerCliente() ? 'Ver mi progreso' : 'Activar mi tarjeta';
  fidelidadActualizarBarra();
}

/* Chip de la carta + bloque de la página */
let fidelidadBarraFalloEn = 0;
let fidelidadBarraConsultando = false;

// Nombre del producto del premio, tomado de la carta por el producto_id de la config.
function fidelidadNombreProductoPremio(nivel) {
  try {
    const prod = nivel && nivel.productoId && CARTAS_UNIFICADAS && Array.isArray(CARTAS_UNIFICADAS.productos)
      ? CARTAS_UNIFICADAS.productos.find((p) => p.id === nivel.productoId) : null;
    const nombre = prod ? String(prod.nombre || '').trim() : '';
    return nombre ? nombre.charAt(0).toUpperCase() + nombre.slice(1).toLowerCase() : '';
  } catch (e) { return ''; }
}

function fidelidadNivelGratis() {
  return fidelidadConfig && fidelidadConfig.niveles
    ? fidelidadConfig.niveles.find((n) => n.tipo === 'producto_gratis') || null : null;
}

// Estado real de la fidelidad del visitante y los textos del chip de la carta y de la línea de
// cada sucursal. Todo sale de la config y de lo que informa el servidor (premios vigentes);
// acá no se calcula ninguna regla.
// estado: inactivo | sin-tarjeta | cargando | sin-sellos | con-sellos | premio
function fidelidadResumenEstado() {
  if (!fidelidadConfig) return { estado: 'inactivo', chip: '', linea: '' };
  const gratis = fidelidadNivelGratis();
  const nombre = fidelidadNombreProductoPremio(gratis);
  const verTarjeta = 'Ver mi tarjeta';
  // Franja de la sucursal para quien todavía no tiene sellos: el premio grande, en una línea.
  const lineaOferta = gratis && nombre ? `${nombre.toUpperCase()} GRATIS` : 'GANÁ PREMIOS';
  const cliente = fidelidadLeerCliente();

  if (!cliente) {
    return {
      estado: 'sin-tarjeta',
      chip: 'Mi tarjeta',
      linea: lineaOferta
    };
  }
  const cache = fidelidadCache.telefono === cliente.telefono ? fidelidadCache : null;
  if (!cache || !cache.progreso) return { estado: 'cargando', chip: 'Mi tarjeta', linea: verTarjeta };

  const ahora = Date.now();
  if ((cache.premios || []).some((p) => p && new Date(p.vencimiento).getTime() > ahora)) {
    return { estado: 'premio', chip: 'Premio', linea: 'Tenés un premio · Ver mi tarjeta' };
  }

  const progreso = cache.progreso;
  if (progreso.activo === false) return { estado: 'inactivo', chip: 'Mi tarjeta', linea: '' };
  const medios = fidelidadMedios(progreso);
  if (!(medios > 0)) return { estado: 'sin-sellos', chip: 'Mi tarjeta', linea: lineaOferta };
  const ciclo = fidelidadConfig.ciclo;
  const llevas = `${fidelidadTextoPuntos(medios)}${ciclo ? `/${ciclo}` : ''}`;
  return { estado: 'con-sellos', sellos: llevas, chip: llevas, linea: `${llevas} · Ver mi tarjeta` };
}

// Chip de la carta: solo con el carrito vacío, fuera de modo mesa, en categorías/productos
// y con el programa activo para este visitante.
// También en la pantalla de modalidad, donde todavía no se eligió cómo pedir.
function fidelidadActualizarChip() {
  const chip = fidelidadEl('fidelidad-chip');
  if (!chip) return;
  const enModalidad = !!cartaEtapaModalidad && cartaEtapaModalidad.classList.contains('carta-etapa-activa')
    && !esCartaSoloLectura();
  const visible = !!fidelidadConfig && (enModalidad || (fidelidadEtapaVisible && cartaPermitePedidos()))
    && CARRITO.length === 0 && fidelidadResumenEstado().estado !== 'inactivo';
  chip.hidden = !visible;
}

// Texto corto del chip de la carta (va debajo del ícono): "Mi tarjeta", "2/10", "Premio".
function fidelidadTextoChip() {
  return fidelidadResumenEstado().chip || 'Mi tarjeta';
}

// Textos de la celda de fidelidad de la portada. Todo sale de la config (premio y pedido del ciclo)
// y de lo que informa el servidor; null = no se muestra.
function portadaFidelidadTextos() {
  if (!fidelidadConfig) return null;
  const r = fidelidadResumenEstado();
  if (r.estado === 'inactivo') return null;
  const titulo = 'Mi tarjeta de fidelidad';
  if (r.estado === 'sin-tarjeta' || r.estado === 'sin-sellos') {
    const gratis = fidelidadNivelGratis();
    const nombre = fidelidadNombreProductoPremio(gratis);
    const en = gratis && Number(gratis.en) > 0 ? ` en tu ${Number(gratis.en)}º pedido` : '';
    return { titulo, sub: nombre ? `Ganá ${nombre} gratis${en}` : 'Ganá premios' };
  }
  if (r.estado === 'con-sellos') return { titulo, sub: `Llevás ${r.sellos}` };
  if (r.estado === 'premio') return { titulo, sub: 'Tenés un premio' };
  return { titulo, sub: 'Ver mi progreso' };
}

// Fila cupón + fidelidad debajo del hero: cada celda aparece sola; una sola ocupa todo el ancho;
// ninguna, la fila no ocupa lugar. La fidelidad va solo en modo una sola sucursal (con 2 o más,
// cada tarjeta trae su línea).
// Hasta que el cupón y la fidelidad respondieron, la fila reserva su alto (sin mostrar nada) para que la
// tarjeta y lo de abajo no se corran cuando llegan los datos. A los 6 s se rinde y colapsa.
var portadaEspera = { cupon: true, fid: true };
function portadaFilaListo(cual) {
  portadaEspera[cual] = false;
  portadaFilaActualizar();
}
setTimeout(() => { portadaEspera.cupon = false; portadaEspera.fid = false; portadaFilaActualizar(); }, 6000);

function portadaFilaActualizar() {
  try {
    const fila = document.getElementById('portada-fila');
    if (!fila) return;
    const cupon = document.getElementById('cartel-cupon');
    const boton = document.getElementById('portada-fidelidad');
    if (boton) {
      const t = portadaDirectaId ? portadaFidelidadTextos() : null;
      boton.hidden = !t;
      if (t) {
        const tit = boton.querySelector('[data-pf-titulo]');
        const sub = boton.querySelector('[data-pf-sub]');
        if (tit && tit.textContent !== t.titulo) tit.textContent = t.titulo;
        if (sub && sub.textContent !== t.sub) sub.textContent = t.sub;
        boton.setAttribute('aria-label', `${t.titulo}. ${t.sub}`);
      }
    }
    const hayCupon = !!cupon && !cupon.hidden;
    const hayFid = !!boton && !boton.hidden;
    const directo = document.body.classList.contains('portada-directa');
    const espera = portadaEspera.cupon || (directo && portadaEspera.fid);
    fila.classList.toggle('portada-fila-espera', espera);
    fila.hidden = !espera && !hayCupon && !hayFid;
    fila.classList.toggle('portada-fila-dos', hayCupon && hayFid);
  } catch (e) {
    console.warn('Portada: no se pudo armar la fila de cupón y fidelidad.', e);
  }
}

// Línea chica de cada tarjeta de sucursal (las tarjetas se generan por JS, así que se rellena acá).
function fidelidadActualizarLineasSucursal() {
  const texto = fidelidadResumenEstado().linea;
  const foto = fidelidadFotoPremio(fidelidadNivelGratis()); // la misma foto que el bloque
  document.querySelectorAll('[data-fidelidad-ir="sucursal"]').forEach((boton) => {
    boton.hidden = !texto;
    const etiqueta = boton.querySelector('.sucursal-fidelidad-texto');
    if (etiqueta) etiqueta.textContent = texto;
    const img = boton.querySelector('.sucursal-fidelidad-foto');
    if (!img) return;
    if (!foto) {
      img.hidden = true;
      img.removeAttribute('src');
    } else if (img.getAttribute('src') !== foto) {
      img.onerror = () => { img.hidden = true; };
      img.src = foto;
      img.hidden = false;
    }
  });
}

function fidelidadActualizarBarra() {
  try {
    fidelidadActualizarLineasSucursal();
    portadaFilaActualizar();
    fidelidadActualizarChip();
    const texto = fidelidadEl('fidelidad-chip-texto');
    if (!texto) return;
    texto.textContent = fidelidadTextoChip();
    // Nombre accesible del chip: incluye el texto visible y dice qué es.
    const r = fidelidadResumenEstado();
    const nombre = r.estado === 'premio' ? 'Premio disponible. Mi tarjeta de fidelidad'
      : r.estado === 'con-sellos' ? `${r.chip} sellos. Mi tarjeta de fidelidad` : 'Mi tarjeta de fidelidad';
    fidelidadEl('fidelidad-chip')?.setAttribute('aria-label', nombre);
    // Con cliente guardado y sin datos frescos, se consultan en segundo plano (con caché de 5 min).
    const cliente = fidelidadLeerCliente();
    if (!cliente || !fidelidadConfig || fidelidadBarraConsultando) return;
    if (Date.now() - fidelidadBarraFalloEn < 60000) return;
    const cache = fidelidadCache.telefono === cliente.telefono ? fidelidadCache : null;
    const fresco = cache && cache.progreso && Date.now() - cache.progresoEn <= FIDELIDAD_CACHE_MS
      && ((cache.premios && Date.now() - cache.premiosEn <= FIDELIDAD_CACHE_MS) || Date.now() < cache.premiosFalloHasta);
    if (fresco) return;
    fidelidadBarraConsultando = true;
    fidelidadObtenerDatos(cliente.telefono, false).then(() => {
      fidelidadBarraConsultando = false;
      fidelidadBarraFalloEn = 0;
      fidelidadActualizarBarra();
    }).catch((error) => {
      fidelidadBarraConsultando = false;
      fidelidadBarraFalloEn = Date.now(); // sin ruido en consola: el enfriamiento ya evita reintentos
    });
  } catch (error) {
    console.warn('Fidelidad: error al dibujar la barra.', error);
  }
}

// Sucursal de la que viene el cliente cuando toca el chip (para "← Volver a la carta de ...").
const FIDELIDAD_CLAVE_VOLVER = 'pm_fidelidad_volver'; // sessionStorage: {id, t}

// Chip de la carta: cierra la carta (el carrito está vacío, no hay aviso) y lleva al bloque.
function fidelidadClickChip() {
  if (CARRITO.length > 0) return;
  try {
    if (cartaActualSucursalId) {
      window.sessionStorage.setItem(FIDELIDAD_CLAVE_VOLVER, JSON.stringify({ id: cartaActualSucursalId, t: Date.now() }));
    }
  } catch (e) {}
  cerrarCarta();
  // Se espera a que cerrarCarta termine de devolver el scroll de la página (doble rAF);
  // el timeout queda de respaldo por si el navegador pausa los frames.
  let hecho = false;
  const ir = () => {
    if (hecho) return;
    hecho = true;
    try { fidelidadActualizarVolver(); } catch (e) {}
    fidelidadIrAlBloque();
  };
  requestAnimationFrame(() => requestAnimationFrame(ir));
  setTimeout(ir, 120);
}

const FIDELIDAD_VOLVER_MAX_MS = 30 * 60 * 1000;

// Sucursal guardada si es reciente (máx. 30 min) y existe; si no, devuelve '' (y limpia lo vencido).
function fidelidadLeerVolver() {
  try {
    const crudo = window.sessionStorage.getItem(FIDELIDAD_CLAVE_VOLVER);
    if (!crudo) return '';
    const dato = JSON.parse(crudo);
    const id = dato && typeof dato.id === 'string' ? dato.id : '';
    const t = Number(dato && dato.t);
    const hayLista = Object.keys(SUCURSALES || {}).length > 0;
    const vencido = !Number.isFinite(t) || Date.now() - t > FIDELIDAD_VOLVER_MAX_MS;
    if (!id || vencido || (hayLista && !SUCURSALES[id])) {
      window.sessionStorage.removeItem(FIDELIDAD_CLAVE_VOLVER);
      return '';
    }
    return hayLista ? sucursalOperativaId(id) : ''; // sin la lista de sucursales todavía no se puede mostrar el nombre
  } catch (e) { return ''; }
}

function fidelidadBorrarVolver() {
  try { window.sessionStorage.removeItem(FIDELIDAD_CLAVE_VOLVER); } catch (e) {}
}

// Muestra "← Volver a la carta de {sucursal}" solo si viene de la carta (dato reciente).
function fidelidadActualizarVolver() {
  const boton = fidelidadEl('fidelidad-volver');
  if (!boton) return;
  const id = fidelidadLeerVolver();
  boton.hidden = !id;
  boton.textContent = id ? `← Volver a la carta de ${SUCURSALES[id].nombre}` : '';
}

function fidelidadClickVolver() {
  const id = fidelidadLeerVolver();
  fidelidadBorrarVolver();
  fidelidadActualizarVolver();
  if (!id) return;
  cargarCartasEnSegundoPlano()
    .then(() => abrirCartaPorSucursal(id))
    .catch((e) => console.warn('No se pudo reabrir la carta.', e));
}

// Lleva al bloque de fidelidad de la página (tarjetas de sucursal y chip de la carta)
// con scroll suave y un destaque breve. Respeta prefers-reduced-motion.
let fidelidadDestaqueTimer = null;
function fidelidadIrAlBloque() {
  const bloque = fidelidadEl('fidelidad-tarjeta');
  if (!bloque || bloque.hidden) return false;
  const reducido = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  // Con window.scrollTo y no scrollIntoView: este le suma el scroll-padding-top global (250px)
  // y en celular el bloque quedaba corto. El título queda 16px debajo del navbar.
  medirNavbarSucursales();
  const altoNav = parseFloat(document.documentElement.style.getPropertyValue('--navbar-alto')) || 70;
  const padArriba = parseFloat(getComputedStyle(bloque).paddingTop) || 0;
  const destino = Math.max(0, Math.round(bloque.getBoundingClientRect().top + window.scrollY + padArriba - altoNav - 16));
  window.scrollTo({ top: destino, behavior: reducido ? 'auto' : 'smooth' });
  try { bloque.focus({ preventScroll: true }); } catch (e) {}
  bloque.classList.add('fidelidad-destaque');
  clearTimeout(fidelidadDestaqueTimer);
  fidelidadDestaqueTimer = setTimeout(() => bloque.classList.remove('fidelidad-destaque'), 1800);
  return true;
}

function fidelidadSetEtapaVisible(visible) {
  try {
    fidelidadEtapaVisible = !!visible;
    fidelidadActualizarTarjeta();
  } catch (error) {
    console.warn('Fidelidad: no se pudo actualizar la tarjeta.', error);
  }
}

function fidelidadActualizarTarjeta() {
  try {
    const tarjeta = fidelidadEl('fidelidad-tarjeta');
    if (!tarjeta) return;

    // El bloque de la página se ve siempre que el programa esté activo (no depende de la carta).
    if (!fidelidadConfig) {
      tarjeta.hidden = true;
      fidelidadCargarConfig().then((config) => {
        if (config) fidelidadActualizarTarjeta();
      }).catch(() => {});
      return;
    }

    tarjeta.hidden = false;
    fidelidadActualizarBarra();
    fidelidadActualizarVolver();
    fidelidadDibujarInvitacion(fidelidadConfig);

    // El formulario y el progreso no se pisan; en cualquier otro caso, la vista de entrada.
    if (fidelidadVista === 'form' || fidelidadVista === 'progreso') return;
    fidelidadMostrarVista('invitacion');
  } catch (error) {
    console.warn('Fidelidad: error al dibujar la tarjeta.', error);
  }
}

async function fidelidadRpc(nombre, parametros) {
  await cargarConfigNube();
  const clienteNube = obtenerClienteNube();
  if (!clienteNube) throw new Error('sin-cliente');
  const { data, error } = await conTiempoLimite(clienteNube.rpc(nombre, parametros), 10000);
  if (error) throw error;
  return data;
}

function fidelidadGuardarCacheSesion() {
  try {
    const c = fidelidadCache;
    if (!c.telefono) return;
    window.sessionStorage.setItem(FIDELIDAD_CLAVE_CACHE, JSON.stringify(c));
  } catch (e) {}
}

// Caché en memoria, respaldada en sessionStorage (sobrevive a recargas) y atada a un teléfono.
function fidelidadCacheParaTelefono(tel) {
  if (fidelidadCache.telefono !== tel) {
    let guardado = null;
    try {
      const dato = JSON.parse(window.sessionStorage.getItem(FIDELIDAD_CLAVE_CACHE) || 'null');
      if (dato && dato.telefono === tel) guardado = dato;
    } catch (e) {}
    fidelidadCache = {
      telefono: tel,
      progreso: (guardado && guardado.progreso) || null,
      progresoEn: Number(guardado && guardado.progresoEn) || 0,
      premios: (guardado && Array.isArray(guardado.premios)) ? guardado.premios : null,
      premiosEn: Number(guardado && guardado.premiosEn) || 0,
      progresoFalloHasta: Number(guardado && guardado.progresoFalloHasta) || 0,
      premiosFalloHasta: Number(guardado && guardado.premiosFalloHasta) || 0
    };
  }
  return fidelidadCache;
}

// Consulta genérica con una sola promesa en curso por recurso, caché de 5 min y enfriamiento de 2 min tras un fallo.
// saltarEnfriamiento: solo para "Reintentar" (acción del cliente): no espera los 2 min posteriores a un fallo.
function fidelidadConsultar(recurso, rpc, tel, forzar, saltarEnfriamiento) {
  if (!tel) return Promise.reject(new Error('sin-telefono'));
  const cache = fidelidadCacheParaTelefono(tel);
  const campo = recurso; // 'progreso' | 'premios'
  const ahora = Date.now();
  const hayDato = campo === 'progreso' ? !!cache.progreso : !!cache.premios;
  const fresco = hayDato && ahora - cache[campo + 'En'] <= FIDELIDAD_CACHE_MS;
  if (fresco && !forzar) return Promise.resolve(cache[campo]);
  const enCurso = fidelidadEnCurso[recurso];
  if (enCurso && enCurso.tel === tel) return enCurso.promesa;
  if (saltarEnfriamiento) cache[campo + 'FalloHasta'] = 0;
  if (ahora < cache[campo + 'FalloHasta']) {
    // En enfriamiento: no se llama al servidor; si hay algo viejo se usa.
    return hayDato ? Promise.resolve(cache[campo]) : Promise.reject(new Error('enfriamiento'));
  }
  const promesa = (async () => {
    try {
      const data = await fidelidadRpc(rpc, { p_telefono: tel });
      if (!data || !data.ok) throw new Error(recurso + '-no-ok');
      const c = fidelidadCacheParaTelefono(tel);
      c[campo] = campo === 'premios' ? (Array.isArray(data.premios) ? data.premios : []) : data;
      c[campo + 'En'] = Date.now();
      c[campo + 'FalloHasta'] = 0;
      fidelidadGuardarCacheSesion();
      return c[campo];
    } catch (error) {
      const c = fidelidadCacheParaTelefono(tel);
      c[campo + 'FalloHasta'] = Date.now() + FIDELIDAD_ENFRIAMIENTO_MS;
      fidelidadGuardarCacheSesion();
      throw error;
    } finally {
      if (fidelidadEnCurso[recurso] && fidelidadEnCurso[recurso].promesa === promesa) fidelidadEnCurso[recurso] = null;
    }
  })();
  fidelidadEnCurso[recurso] = { tel, promesa };
  return promesa;
}

// Solo premios (checkout y tarjeta). Misma caché y misma promesa que el resto.
function fidelidadObtenerPremios(telefono, forzar, saltarEnfriamiento) {
  return fidelidadConsultar('premios', 'mis_premios', fidelidadTelefonoDigitos(telefono), !!forzar, !!saltarEnfriamiento);
}

// Devuelve { progreso, premios }. Si el progreso respondió, un fallo de premios no lo oculta.
async function fidelidadObtenerDatos(telefono, forzar, saltarEnfriamiento) {
  const tel = fidelidadTelefonoDigitos(telefono);
  const [rProgreso, rPremios] = await Promise.allSettled([
    fidelidadConsultar('progreso', 'mi_progreso_fidelidad', tel, !!forzar, !!saltarEnfriamiento),
    fidelidadObtenerPremios(tel, !!forzar, !!saltarEnfriamiento)
  ]);
  if (rProgreso.status !== 'fulfilled') throw rProgreso.reason;
  return { progreso: rProgreso.value, premios: rPremios.status === 'fulfilled' ? rPremios.value : [] };
}

// Íconos de hito (SVG inline): lleno = cumplido, contorno = pendiente.
function fidelidadIconoHito(tipo, lleno) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('class', 'fidelidad-sello-icono');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const trazo = (d) => {
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', d);
    p.setAttribute('fill', lleno ? 'currentColor' : 'none');
    p.setAttribute('stroke', 'currentColor');
    p.setAttribute('stroke-width', '2');
    p.setAttribute('stroke-linejoin', 'round');
    p.setAttribute('stroke-linecap', 'round');
    svg.appendChild(p);
  };
  if (tipo === 'producto_gratis') {
    trazo('M3 9h18v4H3z');   // tapa
    trazo('M5 13h14v8H5z');  // caja
    trazo('M12 9v12');       // cinta
    trazo('M12 9C9 9 7.5 7.5 8.3 6c.9-1.6 3.7-.6 3.7 3zM12 9c3 0 4.5-1.5 3.7-3-.9-1.6-3.7-.6-3.7 3z'); // moño
  } else {
    trazo('M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.2l-5.7 3.1 1.1-6.3L2.8 9.5l6.4-.9z'); // estrella
  }
  return svg;
}

// Filas parejas de hasta 6 círculos (10 → 5+5, 12 → 6+6).
function fidelidadColumnas(ciclo) {
  const filas = Math.ceil(ciclo / 6);
  return Math.ceil(ciclo / filas);
}

// El nombre del producto gratis solo lo informa el servidor para el próximo hito.
function fidelidadTextoNivelAria(nivel, proximo) {
  if (nivel.tipo === 'producto_gratis') {
    const coincide = proximo && proximo.tipo === 'producto_gratis' && proximo.producto
      && proximo.enPedido === nivel.en;
    return coincide ? `${String(proximo.producto)} gratis` : 'producto gratis';
  }
  return `${nivel.valor}% de descuento`;
}

function fidelidadFormatearVencimientoHora(valor) {
  const fecha = new Date(valor);
  if (Number.isNaN(fecha.getTime())) return '';
  return fecha.toLocaleString('es-AR', {
    timeZone: 'America/Argentina/Buenos_Aires', day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: false
  }).replace(',', '');
}

// Dibuja los sellos del ciclo (vista de progreso e invitación; medios = 0 deja todos vacíos).
function fidelidadLlenarSellos(sellos, config, medios) {
  sellos.textContent = '';
  const porEn = new Map(config.niveles.map((n) => [n.en, n]));
  sellos.style.setProperty('--fid-cols', String(fidelidadColumnas(config.ciclo)));
  // Escritorio: una sola fila si el ciclo es corto.
  sellos.style.setProperty('--fid-todos', String(config.ciclo <= 12 ? config.ciclo : fidelidadColumnas(config.ciclo)));
  for (let i = 1; i <= config.ciclo; i++) {
    const hecho = 2 * i <= medios;
    const mitad = !hecho && medios === 2 * i - 1; // medio círculo
    const nivel = porEn.get(i);
    const sello = document.createElement('span');
    sello.className = 'fidelidad-sello';
    if (hecho) sello.classList.add('lleno');
    if (mitad) sello.classList.add('medio');
    if (nivel) {
      sello.classList.add('hito');
      sello.appendChild(fidelidadIconoHito(nivel.tipo, hecho));
    }
    const num = document.createElement('span');
    num.className = 'fidelidad-sello-num';
    num.textContent = String(i);
    sello.appendChild(num);
    sellos.appendChild(sello);
  }
}

function fidelidadDibujarProgreso(cliente, datos) {
  const saludo = fidelidadEl('fidelidad-saludo');
  const sellos = fidelidadEl('fidelidad-sellos');
  const faltan = fidelidadEl('fidelidad-faltan');
  const premiosEl = fidelidadEl('fidelidad-premios');
  const progreso = datos.progreso || {};
  const medios = fidelidadMedios(progreso);
  const faltanMedios = fidelidadFaltanMedios(progreso);
  const posTxt = fidelidadTextoPuntos(medios);
  const proximo = progreso.proximo_premio
    ? Object.assign({}, progreso.proximo_premio, { enPedido: (medios + faltanMedios) / 2 })
    : null;

  if (saludo) saludo.textContent = cliente.nombre ? `¡Hola, ${cliente.nombre}!` : '¡Hola!';

  // Premios vigentes: lo más destacado de la tarjeta.
  const ahora = Date.now();
  const vigentes = (datos.premios || [])
    .filter((p) => p && new Date(p.vencimiento).getTime() > ahora)
    .sort((a, b) => new Date(a.vencimiento).getTime() - new Date(b.vencimiento).getTime());

  if (sellos) {
    sellos.textContent = '';
    const config = fidelidadConfig;
    if (config && config.ciclo <= 24) {
      fidelidadLlenarSellos(sellos, config, medios);
      const hitos = config.niveles
        .map((n) => `Pedido ${n.en}: ${fidelidadTextoNivelAria(n, proximo)}.`)
        .join(' ');
      sellos.setAttribute('aria-label', `Llevás ${posTxt} de ${config.ciclo} pedidos. ${hitos}`);
    } else {
      sellos.setAttribute('aria-label', `Llevás ${posTxt} pedidos en el ciclo.`);
    }
  }

  if (premiosEl) {
    premiosEl.textContent = '';
    vigentes.forEach((premio, idx) => {
      const item = document.createElement('div');
      item.className = 'fidelidad-premio-item' + (idx === 0 ? ' principal' : '');
      const titulo = document.createElement('strong');
      titulo.className = 'fidelidad-banner-titulo';
      titulo.textContent = idx === 0
        ? `🎁 ¡Tenés un premio! ${fidelidadDescribirPremio(premio)}`
        : `🎁 ${fidelidadDescribirPremio(premio)}`;
      item.appendChild(titulo);
      const venc = fidelidadFormatearVencimientoHora(premio.vencimiento);
      if (venc) {
        const sub = document.createElement('span');
        sub.className = 'fidelidad-banner-sub';
        sub.textContent = `Vence el ${venc} (hora Argentina)`;
        item.appendChild(sub);
      }
      premiosEl.appendChild(item);
    });
  }

  if (faltan) {
    faltan.textContent = '';
    faltan.hidden = vigentes.length > 0;
    faltan.classList.remove('secundario');
    if (progreso.activo === false) {
      faltan.textContent = 'El programa de fidelidad no está activo por ahora.';
      faltan.classList.add('secundario');
    } else {
      const premio = fidelidadDescribirProximo(progreso.proximo_premio);
      if (Number.isFinite(faltanMedios) && faltanMedios >= 1 && premio) {
        fidelidadDibujarFraseFaltan(faltan, faltanMedios, premio);
      } else {
        faltan.textContent = `Llevás ${posTxt} ${medios === 2 ? 'pedido' : 'pedidos'}.`;
        faltan.classList.add('secundario');
      }
    }
  }
  fidelidadDibujarExtrasProgreso(fidelidadConfig);
  fidelidadActualizarBarra();
}

// "← Volver" del progreso: vuelve a la vista de entrada.
function fidelidadVolverAEntrada() {
  fidelidadConsultaToken++; // una consulta en curso no debe reabrir el progreso
  fidelidadMostrarEstado('', false);
  fidelidadMostrarVista('invitacion');
}

// "Cambiar de número": solo olvida el número en este navegador; no toca el servidor.
function fidelidadCambiarNumero() {
  if (fidelidadOcupada) return;
  fidelidadConsultaToken++; // descarta una consulta del número anterior que siga en curso
  fidelidadOlvidarCliente();
  fidelidadInvalidarCache();
  fidelidadEl('fidelidad-form')?.reset();
  fidelidadMostrarEstado('', false);
  fidelidadMostrarErrorForm('');
  fidelidadMostrarVista('form');
  fidelidadEl('fidelidad-nombre')?.focus({ preventScroll: true });
}

/* --- Estado de carga de las acciones del cliente (Ver mi progreso, formulario, Actualizar) ---
   La consulta pasiva de la barra NO lo usa: ahí no hay overlay. */
const FIDELIDAD_CARGA_MIN_MS = 3000;    // una pasada completa de la secuencia (10º encendido ~2,75 s); solo con espera real y sin reduced-motion
const FIDELIDAD_CARGA_YA_CASI_MS = 1500;
const FIDELIDAD_CARGA_PASO_MS = 250;
let fidelidadCarga = { timers: [], intervalo: 0, foco: null, alFin: null, activa: false };

function fidelidadReducirMovimiento() {
  try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
}

// ¿Ya hay progreso (y premios) frescos, o en enfriamiento con dato viejo? Entonces responde al instante.
function fidelidadDatosFrescos(telefono, forzar) {
  if (forzar) return false;
  const c = fidelidadCacheParaTelefono(fidelidadTelefonoDigitos(telefono));
  const ahora = Date.now();
  const listo = (dato, en, falloHasta) => !!dato && (ahora - en <= FIDELIDAD_CACHE_MS || ahora < falloHasta);
  return listo(c.progreso, c.progresoEn, c.progresoFalloHasta) && (listo(c.premios, c.premiosEn, c.premiosFalloHasta) || ahora < c.premiosFalloHasta);
}

function fidelidadCargaLimpiarTimers() {
  fidelidadCarga.timers.forEach((t) => clearTimeout(t));
  fidelidadCarga.timers = [];
  if (fidelidadCarga.intervalo) clearInterval(fidelidadCarga.intervalo);
  fidelidadCarga.intervalo = 0;
}

// Enciende los sellos en secuencia 1→N, hace una pausa y reinicia. 5º y 10º con destello corto.
function fidelidadCargaSecuencia() {
  const cont = fidelidadEl('fidelidad-carga-sellos');
  if (!cont || !fidelidadConfig) return;
  fidelidadLlenarSellos(cont, fidelidadConfig, 0);
  if (fidelidadReducirMovimiento()) return; // quieto: círculos en reposo
  const sellos = Array.from(cont.children);
  const total = sellos.length;
  let paso = 0;
  fidelidadCarga.intervalo = setInterval(() => {
    const p = paso % (total + 4);
    if (p === 0) sellos.forEach((s) => s.classList.remove('encendido', 'destello'));
    else if (p <= total) {
      const s = sellos[p - 1];
      s.classList.add('encendido');
      if (s.classList.contains('hito')) { s.classList.remove('destello'); void s.offsetWidth; s.classList.add('destello'); }
    }
    paso++;
  }, FIDELIDAD_CARGA_PASO_MS);
}

function fidelidadCargaEmpezarEspera() {
  fidelidadCargaLimpiarTimers();
  const espera = fidelidadEl('fidelidad-carga-espera');
  const error = fidelidadEl('fidelidad-carga-error');
  const texto = fidelidadEl('fidelidad-carga-texto');
  fidelidadEl('fidelidad-cargando')?.classList.remove('con-error');
  if (error) error.hidden = true;
  if (espera) espera.hidden = false;
  if (texto) texto.textContent = 'Revisando la parrilla…';
  fidelidadCarga.timers.push(setTimeout(() => {
    const t = fidelidadEl('fidelidad-carga-texto');
    if (t) t.textContent = 'Ya casi, no te vayas…';
  }, FIDELIDAD_CARGA_YA_CASI_MS));
  fidelidadCargaSecuencia();
}

function fidelidadCargaAbrir() {
  const inner = document.querySelector('#fidelidad-tarjeta .fidelidad-bloque-int');
  const capa = fidelidadEl('fidelidad-cargando');
  if (!inner || !capa) return false;
  fidelidadCarga.foco = document.activeElement && inner.contains(document.activeElement) ? document.activeElement : null;
  // La capa copia la tarjeta de entrada: mismo título y misma letra chica.
  const cfg = fidelidadConfig;
  const t = fidelidadEl('fidelidad-carga-titulo');
  if (t) t.textContent = (fidelidadEl('fidelidad-inv-titulo')?.textContent || '').trim();
  const letra = fidelidadEl('fidelidad-carga-letra');
  if (letra) letra.textContent = cfg ? fidelidadTextoCondiciones(cfg) : '';
  const reducir = fidelidadReducirMovimiento();
  const desde = inner.offsetHeight;
  inner.classList.add('cargando');
  Array.from(inner.children).forEach((h) => { if (h !== capa) h.setAttribute('inert', ''); });
  capa.classList.remove('saliendo');
  capa.hidden = false;
  fidelidadCarga.activa = true;
  fidelidadCargaEmpezarEspera();
  // Alto de la tarjeta real (el de la capa + bordes): sin franjas vacías y sin saltos.
  const hasta = capa.offsetHeight + (inner.offsetHeight - inner.clientHeight);
  if (!reducir && Math.abs(hasta - desde) > 1) {
    inner.style.transition = 'none';
    inner.style.height = desde + 'px';
    void inner.offsetHeight;
    inner.style.transition = 'height 0.25s ease, border-color 0.4s ease, box-shadow 0.4s ease';
  } else inner.style.transition = 'none';
  inner.style.height = hasta + 'px';
  return true;
}

// Cierra la capa: el resultado ya está pintado debajo (invisible); se anima el alto y se funde.
function fidelidadCargaCerrar(volverFoco) {
  fidelidadCargaLimpiarTimers();
  const inner = document.querySelector('#fidelidad-tarjeta .fidelidad-bloque-int');
  const capa = fidelidadEl('fidelidad-cargando');
  if (!inner || !capa || !fidelidadCarga.activa) return;
  fidelidadCarga.activa = false;
  const reducir = fidelidadReducirMovimiento();
  const desde = inner.offsetHeight;
  inner.style.height = 'auto';
  const hasta = inner.offsetHeight;
  if (!reducir && Math.abs(hasta - desde) > 1) {
    inner.style.height = desde + 'px';
    void inner.offsetHeight;
    inner.style.transition = 'height 0.3s ease, border-color 0.4s ease, box-shadow 0.4s ease';
    inner.style.height = hasta + 'px';
    setTimeout(() => { inner.style.height = ''; inner.style.transition = ''; }, 330);
  } else {
    inner.style.height = '';
    inner.style.transition = '';
  }
  inner.classList.remove('cargando');
  Array.from(inner.children).forEach((h) => h.removeAttribute('inert'));
  if (reducir) capa.hidden = true;
  else {
    capa.classList.add('saliendo');
    fidelidadCarga.timers.push(setTimeout(() => { capa.hidden = true; capa.classList.remove('saliendo'); }, 270));
  }
  const foco = fidelidadCarga.foco;
  fidelidadCarga.foco = null;
  if (volverFoco && foco && document.contains(foco) && foco.offsetParent) foco.focus({ preventScroll: true });
  const fin = fidelidadCarga.alFin;
  fidelidadCarga.alFin = null;
  if (fin) fin();
}

function fidelidadCargaMostrarError() {
  fidelidadCargaLimpiarTimers();
  const espera = fidelidadEl('fidelidad-carga-espera');
  const error = fidelidadEl('fidelidad-carga-error');
  fidelidadEl('fidelidad-cargando')?.classList.add('con-error');
  if (espera) espera.hidden = true;
  if (error) error.hidden = false;
  fidelidadEl('fidelidad-carga-reintentar')?.focus({ preventScroll: true });
}

/* Corre una acción con el estado de carga.
   trabajo(saltar): hace la consulta (saltar = true en "Reintentar": se salta el enfriamiento).
   alExito(res): pinta el resultado (la capa todavía lo tapa). alError(e): devuelve true si el error se mostró inline.
   alFin(): se llama una vez cuando todo terminó (éxito, error inline o "Volver"). */
async function fidelidadConCarga({ trabajo, alExito, alError, alFin }) {
  const token = ++fidelidadConsultaToken;
  if (!fidelidadCargaAbrir()) {
    // Sin capa en la página: se corre igual, sin animación.
    try { alExito(await trabajo(false)); } catch (e) { if (!(alError && alError(e))) fidelidadMostrarEstado(FIDELIDAD_MSG_PROGRESO, true); }
    if (alFin) alFin();
    return;
  }
  fidelidadCarga.alFin = alFin || null;
  const ejecutar = async (saltar) => {
    const inicio = Date.now();
    let resultado;
    try {
      resultado = await trabajo(saltar);
    } catch (error) {
      if (token !== fidelidadConsultaToken) return;
      if (alError && alError(error)) { fidelidadCargaCerrar(true); return; }
      fidelidadCargaMostrarError(); // el error se muestra enseguida, sin espera falsa
      return;
    }
    const resto = fidelidadReducirMovimiento() ? 0 : FIDELIDAD_CARGA_MIN_MS - (Date.now() - inicio);
    if (resto > 0) await new Promise((r) => setTimeout(r, resto));
    if (token !== fidelidadConsultaToken) return;
    alExito(resultado);
    fidelidadCargaCerrar(false);
  };
  fidelidadCarga.reintentar = () => { fidelidadCargaEmpezarEspera(); return ejecutar(true); };
  fidelidadCarga.volver = () => { fidelidadConsultaToken++; fidelidadCargaCerrar(true); };
  return ejecutar(false);
}

function fidelidadCargaClickReintentar() {
  if (fidelidadCarga.activa && fidelidadCarga.reintentar) fidelidadCarga.reintentar();
}

function fidelidadCargaClickVolver() {
  if (fidelidadCarga.activa && fidelidadCarga.volver) fidelidadCarga.volver();
}

// conCarga: solo las acciones del cliente (nunca el refresco tras un pedido ni la consulta pasiva).
async function fidelidadMostrarProgreso(forzar, conCarga) {
  const cliente = fidelidadLeerCliente();
  if (!cliente) { fidelidadMostrarVista('form'); return; }
  if (conCarga && !fidelidadDatosFrescos(cliente.telefono, forzar)) {
    fidelidadMostrarEstado('', false);
    return fidelidadConCarga({
      trabajo: (saltar) => fidelidadObtenerDatos(cliente.telefono, !!forzar, !!saltar),
      alExito: (datos) => { fidelidadDibujarProgreso(cliente, datos); fidelidadMostrarVista('progreso'); }
    });
  }
  const token = ++fidelidadConsultaToken;
  fidelidadMostrarEstado('Consultando tu progreso...', false);
  try {
    const datos = await fidelidadObtenerDatos(cliente.telefono, !!forzar);
    if (token !== fidelidadConsultaToken) return;
    fidelidadDibujarProgreso(cliente, datos);
    fidelidadMostrarVista('progreso');
    fidelidadMostrarEstado('', false);
  } catch (error) {
    if (token !== fidelidadConsultaToken) return;
    fidelidadMostrarEstado(FIDELIDAD_MSG_PROGRESO, true);
  }
}

function fidelidadMostrarErrorForm(texto) {
  const el = fidelidadEl('fidelidad-form-error');
  if (!el) return;
  el.textContent = texto || '';
  el.hidden = !texto;
}

async function fidelidadEnviarFormulario(evento) {
  evento.preventDefault();
  if (fidelidadOcupada) return;
  const nombre = normalizarTextoMensaje(fidelidadEl('fidelidad-nombre')?.value, true);
  const apellido = normalizarTextoMensaje(fidelidadEl('fidelidad-apellido')?.value, true);
  const telefono = fidelidadTelefonoDigitos(fidelidadEl('fidelidad-telefono')?.value);
  const acepta = !!fidelidadEl('fidelidad-acepta-promos')?.checked;

  if (nombre.length < 2) { fidelidadMostrarErrorForm('Ingresá tu nombre.'); return; }
  if (apellido.length < 2) { fidelidadMostrarErrorForm('Ingresá tu apellido.'); return; }
  if (!telefono) { fidelidadMostrarErrorForm(MSG_TELEFONO_AR); return; }
  fidelidadMostrarErrorForm('');

  const boton = fidelidadEl('fidelidad-btn-enviar');
  fidelidadOcupada = true;
  if (boton) boton.disabled = true;
  // registrar_cliente es idempotente (teléfono único), pero si el registro ya salió bien, "Reintentar" solo repite la consulta.
  let registrado = false;
  await fidelidadConCarga({
    trabajo: async (saltar) => {
      if (!registrado) {
        const data = await fidelidadRpc('registrar_cliente', {
          p_nombre: nombre, p_apellido: apellido, p_telefono: telefono, p_acepta_promos: acepta
        });
        if (!data || !data.ok) {
          const rechazo = new Error('registro-rechazado');
          rechazo.mensajeServidor = (data && data.mensaje) || FIDELIDAD_MSG_ERROR;
          throw rechazo;
        }
        registrado = true;
        fidelidadGuardarCliente({ nombre, apellido, telefono });
        fidelidadInvalidarCache();
      }
      return fidelidadObtenerDatos(telefono, true, !!saltar);
    },
    alExito: (datos) => {
      fidelidadDibujarProgreso({ nombre, apellido, telefono }, datos);
      fidelidadMostrarVista('progreso');
    },
    alError: (error) => {
      if (error && error.mensajeServidor) { fidelidadMostrarErrorForm(error.mensajeServidor); return true; }
      console.warn('Fidelidad: no se pudo registrar o consultar.', error);
      return false; // red/tiempo: panel de error con "Reintentar"
    },
    alFin: () => {
      fidelidadOcupada = false;
      if (boton) boton.disabled = false;
    }
  });
}

function fidelidadClickVer() {
  fidelidadMostrarEstado('', false);
  if (fidelidadLeerCliente()) fidelidadMostrarProgreso(false, true);
  else {
    fidelidadMostrarErrorForm('');
    fidelidadMostrarVista('form');
  }
}

function fidelidadClickActualizar() {
  const ahora = Date.now();
  if (ahora < fidelidadActualizarBloqueadoHasta) return;
  fidelidadActualizarBloqueadoHasta = ahora + 10000;
  fidelidadMostrarProgreso(true, true);
}

/* --- Premios en el checkout --- */

function fidelidadDescuentoPremio(subtotal) {
  // Solo vista previa: el descuento real lo calcula crear_pedido.
  if (!premioElegido || premioElegido.tipo !== 'descuento_porcentaje') return 0;
  const base = Number(subtotal) || 0;
  let monto = Math.round(base * (Number(premioElegido.valor) || 0) / 100);
  const tope = Number(premioElegido.tope_en_pesos);
  if (Number.isFinite(tope) && tope > 0) monto = Math.min(monto, tope);
  return Math.max(0, Math.min(monto, base));
}

function fidelidadActualizarLineaPremio() {
  const linea = fidelidadEl('linea-premio');
  if (!linea) return;
  const etiqueta = fidelidadEl('checkout-premio-etiqueta');
  const monto = fidelidadEl('checkout-premio-monto');
  linea.hidden = !premioElegido;
  linea.style.display = premioElegido ? 'flex' : 'none';
  if (!premioElegido) return;
  if (etiqueta) etiqueta.textContent = `Premio: ${fidelidadDescribirPremio(premioElegido)}`;
  if (monto) {
    monto.textContent = premioElegido.tipo === 'producto_gratis'
      ? 'Sin cargo'
      : `- ${formatearPrecioAR(fidelidadDescuentoPremio(obtenerSubtotalCarrito()))}`;
  }
}

function fidelidadBloquearCupon(bloquear) {
  const input = fidelidadEl('cliente-cupon');
  const boton = fidelidadEl('btn-aplicar-cupon');
  if (input) input.disabled = !!bloquear;
  if (boton) boton.disabled = !!bloquear;
}

function fidelidadElegirPremio(premio) {
  premioElegido = premio || null;
  if (premioElegido) {
    quitarCuponAplicado();
    mostrarEstadoCupon('Con un premio no se puede usar un cupón.', '');
    fidelidadBloquearCupon(true);
  } else {
    fidelidadBloquearCupon(false);
    mostrarEstadoCupon('');
  }
  fidelidadActualizarLineaPremio();
  actualizarResumenPago(obtenerSubtotalCarrito());
  document.querySelectorAll('#checkout-premios-lista .checkout-premio-opcion').forEach((op) => {
    const radio = op.querySelector('input');
    op.classList.toggle('activa', !!(radio && radio.checked));
  });
}

function fidelidadDibujarPremiosCheckout(premios) {
  const contenedor = fidelidadEl('checkout-premios');
  const lista = fidelidadEl('checkout-premios-lista');
  if (!contenedor || !lista) return;
  lista.textContent = '';

  const ahora = Date.now();
  premiosCheckout = (premios || []).filter((p) => p && p.id && new Date(p.vencimiento).getTime() > ahora);
  if (premioElegido) {
    const vigente = premiosCheckout.find((p) => p.id === premioElegido.id);
    if (!vigente) fidelidadElegirPremio(null);
  }
  if (premiosCheckout.length === 0) {
    contenedor.hidden = true;
    return;
  }

  const agregar = (valorId, texto, premio) => {
    const label = document.createElement('label');
    label.className = 'checkout-premio-opcion';
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'checkout-premio';
    radio.value = valorId;
    radio.checked = premio ? !!(premioElegido && premioElegido.id === premio.id) : !premioElegido;
    radio.addEventListener('change', () => { if (radio.checked) fidelidadElegirPremio(premio); });
    const span = document.createElement('span');
    span.textContent = texto;
    label.append(radio, span);
    label.classList.toggle('activa', radio.checked);
    lista.appendChild(label);
  };

  agregar('', 'No usar premio', null);
  premiosCheckout.forEach((premio) => {
    const venc = fidelidadFormatearVencimiento(premio.vencimiento);
    agregar(String(premio.id), `${fidelidadDescribirPremio(premio)}${venc ? ` (vence el ${venc})` : ''}`, premio);
  });
  contenedor.hidden = false;
  sincronizarBloqueoPremiosPorCupon();
}

function fidelidadResetCheckout() {
  premiosCheckoutToken++;
  clearTimeout(premiosCheckoutTimer);
  premiosCheckout = [];
  if (premioElegido) {
    premioElegido = null;
    fidelidadBloquearCupon(false);
    fidelidadActualizarLineaPremio();
  }
  const contenedor = fidelidadEl('checkout-premios');
  const lista = fidelidadEl('checkout-premios-lista');
  const estado = fidelidadEl('checkout-premios-estado');
  if (contenedor) contenedor.hidden = true;
  if (lista) lista.textContent = '';
  if (estado) estado.textContent = '';
}

async function fidelidadConsultarPremiosCheckout(tel) {
  const token = ++premiosCheckoutToken;
  try {
    const config = fidelidadConfig || await fidelidadCargarConfig();
    if (token !== premiosCheckoutToken) return;
    if (!config) { fidelidadDibujarPremiosCheckout([]); return; }
    const premios = await fidelidadObtenerPremios(tel, false);
    if (token !== premiosCheckoutToken) return;
    fidelidadDibujarPremiosCheckout(premios);
  } catch (error) {
    if (token !== premiosCheckoutToken) return;
    // Un fallo acá no frena el pedido: simplemente no se ofrecen premios.
    fidelidadDibujarPremiosCheckout([]);
  }
}

function fidelidadProgramarConsultaPremios() {
  try {
    clearTimeout(premiosCheckoutTimer);
    const tel = fidelidadTelefonoDigitos(fidelidadEl('cliente-telefono')?.value);
    if (!tel) {
      premiosCheckoutToken++;
      fidelidadDibujarPremiosCheckout([]);
      return;
    }
    premiosCheckoutTimer = setTimeout(() => { fidelidadConsultarPremiosCheckout(tel); }, 700);
  } catch (error) {
    console.warn('Fidelidad: no se pudo programar la consulta de premios.', error);
  }
}

// Después de un pedido: el caché ya no vale (cambió el premio o el contador).
function fidelidadTrasPedido() {
  try {
    fidelidadInvalidarCache();
    fidelidadResetCheckout();
    if (fidelidadVista === 'progreso') {
      if (fidelidadLeerCliente()) fidelidadMostrarProgreso(true);
      else fidelidadMostrarVista('invitacion');
    }
    fidelidadActualizarTarjeta();
  } catch (error) {
    console.warn('Fidelidad: error al limpiar tras el pedido.', error);
  }
}

function fidelidadIniciar() {
  try {
    fidelidadEl('fidelidad-chip')?.addEventListener('click', fidelidadClickChip);
    fidelidadEl('fidelidad-volver')?.addEventListener('click', fidelidadClickVolver);
    // Accesos al bloque (línea de las tarjetas): delegados, sobreviven a re-renders.
    document.addEventListener('click', (e) => {
      const ir = e.target && e.target.closest ? e.target.closest('[data-fidelidad-ir]') : null;
      if (ir) { e.preventDefault(); trackearClicPortada('fidelidad', sucursalPortada()); fidelidadIrAlBloque(); }
    });
    fidelidadEl('fidelidad-btn-ver')?.addEventListener('click', fidelidadClickVer);
    fidelidadEl('fidelidad-form')?.addEventListener('submit', fidelidadEnviarFormulario);
    fidelidadEl('fidelidad-btn-cancelar')?.addEventListener('click', () => {
      fidelidadMostrarErrorForm('');
      fidelidadMostrarVista('invitacion');
    });
    fidelidadEl('fidelidad-btn-actualizar')?.addEventListener('click', fidelidadClickActualizar);
    fidelidadEl('fidelidad-btn-volver-entrada')?.addEventListener('click', fidelidadVolverAEntrada);
    fidelidadEl('fidelidad-carga-reintentar')?.addEventListener('click', fidelidadCargaClickReintentar);
    fidelidadEl('fidelidad-carga-volver')?.addEventListener('click', fidelidadCargaClickVolver);
    fidelidadEl('fidelidad-btn-cambiar')?.addEventListener('click', fidelidadCambiarNumero);
    fidelidadEl('cliente-telefono')?.addEventListener('input', fidelidadProgramarConsultaPremios);
    // La config y el progreso se piden después del primer render, sin bloquear nada.
    const arrancar = () => {
      // El nombre y la foto del premio salen de la carta: se espera a las dos.
      const lanzar = () => Promise.all([fidelidadCargarConfig(), cargarCartasEnSegundoPlano()])
        .then(() => fidelidadActualizarTarjeta()).catch(() => {}).finally(() => portadaFilaListo('fid'));
      if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(lanzar, { timeout: 1500 });
      else setTimeout(lanzar, 200);
    };
    if (document.readyState === 'complete') arrancar();
    else window.addEventListener('load', arrancar, { once: true });
  } catch (error) {
    console.warn('Fidelidad: no se pudo iniciar.', error);
  }
}
fidelidadIniciar();

/* ===== Calificación de pedidos (031/032) ===== */
// El servidor decide todo: estado, plazo, puntos y premios. Acá solo se guarda
// el id del pedido, se consulta pedido_para_calificar y se muestra lo que
// responden pedido_para_calificar / calificar_pedido. Los textos del cliente
// siempre van con textContent.
const CALIFICAR_CLAVE_LOCAL = 'pm_calificar_pedidos';
const CALIFICAR_CLAVE_CERRADO = 'pm_calificar_cartel_cerrado';
const CALIFICAR_RETENCION_MS = 10 * 24 * 60 * 60 * 1000; // el plazo real (7 días) lo valida el servidor
const CALIFICAR_MAX_GUARDADOS = 5;
const CALIFICAR_UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const CALIFICAR_ESTADOS_FINALES = ['ya_calificado', 'vencido', 'cancelado', 'no_encontrado'];
const CALIFICAR_MENSAJES = {
  no_entregado: ['Todavía no lo recibiste', 'Tu pedido todavía no fue entregado. Calificalo cuando lo recibas.'],
  ya_calificado: ['Ya lo calificaste', 'Este pedido ya fue calificado. ¡Gracias!'],
  vencido: ['Pasó el plazo', 'Pasó el plazo de 7 días para calificar este pedido.'],
  cancelado: ['Pedido cancelado', 'Este pedido no se puede calificar.'],
  limite: ['Demasiados intentos', 'Probá de nuevo en unos minutos.'],
  no_encontrado: ['No encontramos el pedido', 'Revisá que el link esté completo.'],
  error: ['Algo salió mal', 'No pudimos cargar tu pedido. Probá de nuevo en unos minutos.']
};

const calificarEstado = {
  pedidoId: null, info: null, comida: 0, entrega: 0, ocupado: false, origenFoco: null,
  cartelId: null, cartelInfo: null
};

function calificarEl(id) {
  return document.getElementById(id);
}

function calificarLeerGuardados() {
  try {
    const lista = JSON.parse(window.localStorage.getItem(CALIFICAR_CLAVE_LOCAL) || '[]');
    if (!Array.isArray(lista)) return [];
    const limite = Date.now() - CALIFICAR_RETENCION_MS;
    return lista
      .filter((x) => x && CALIFICAR_UUID.test(String(x.id)) && Number(x.ts) > limite)
      .map((x) => ({ id: String(x.id).toLowerCase(), ts: Number(x.ts) }));
  } catch (e) {
    return [];
  }
}

function calificarGuardarLista(lista) {
  try {
    window.localStorage.setItem(CALIFICAR_CLAVE_LOCAL, JSON.stringify(lista.slice(0, CALIFICAR_MAX_GUARDADOS)));
  } catch (e) { /* sin storage: queda el link por WhatsApp */ }
}

// Se llama al crear el pedido: guarda su id para ofrecer la calificación más tarde.
function calificarRecordarPedido(id) {
  const limpio = String(id || '').toLowerCase();
  if (!CALIFICAR_UUID.test(limpio)) return;
  const lista = calificarLeerGuardados().filter((x) => x.id !== limpio);
  lista.unshift({ id: limpio, ts: Date.now() });
  calificarGuardarLista(lista);
  try { window.sessionStorage.removeItem(CALIFICAR_CLAVE_CERRADO); } catch (e) {}
}

function calificarOlvidarPedido(id) {
  calificarGuardarLista(calificarLeerGuardados().filter((x) => x.id !== String(id || '').toLowerCase()));
}

async function calificarConsultar(id) {
  const data = await fidelidadRpc('pedido_para_calificar', { p_pedido_id: id });
  return data && typeof data === 'object' ? data : { ok: false, estado: 'error' };
}

/* --- Cartel --- */
function calificarOcultarCartel() {
  const cartel = calificarEl('calificar-cartel');
  if (cartel) cartel.hidden = true;
}

async function calificarRevisarCartel() {
  try {
    try { if (window.sessionStorage.getItem(CALIFICAR_CLAVE_CERRADO) === '1') return; } catch (e) {}
    const lista = calificarLeerGuardados().slice(0, 3);
    for (const item of lista) {
      let info;
      try { info = await calificarConsultar(item.id); } catch (e) { continue; }
      const estado = info && info.estado;
      if (estado === 'ok') {
        calificarEstado.cartelId = item.id;
        calificarEstado.cartelInfo = info;
        const cartel = calificarEl('calificar-cartel');
        if (cartel) cartel.hidden = false;
        return;
      }
      if (CALIFICAR_ESTADOS_FINALES.includes(estado)) calificarOlvidarPedido(item.id);
    }
  } catch (error) {
    console.warn('Calificación: no se pudo revisar el cartel.', error);
  }
}

/* --- Estrellas --- */
function calificarPintarEstrellas(contenedor, valor) {
  if (!contenedor) return;
  contenedor.querySelectorAll('.calificar-estrella').forEach((boton, idx) => {
    const n = idx + 1;
    boton.classList.toggle('activa', n <= valor);
    boton.setAttribute('aria-checked', n === valor ? 'true' : 'false');
  });
}

function calificarElegirEstrellas(clave, valor, contenedor, estado) {
  estado[clave] = valor;
  calificarPintarEstrellas(contenedor, valor);
}

// opcional = tocar de nuevo la estrella elegida la quita (entrega).
// estado = objeto donde se guarda el valor (calificarEstado o mesaEstado).
function calificarCrearEstrellas(contenedor, clave, opcional, estado = calificarEstado) {
  if (!contenedor) return;
  contenedor.textContent = '';
  for (let n = 1; n <= 5; n++) {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'calificar-estrella';
    boton.setAttribute('role', 'radio');
    boton.setAttribute('aria-checked', 'false');
    boton.setAttribute('aria-label', `${n} de 5 estrellas`);
    boton.textContent = '★';
    boton.addEventListener('click', () => {
      calificarElegirEstrellas(clave, opcional && estado[clave] === n ? 0 : n, contenedor, estado);
    });
    boton.addEventListener('keydown', (e) => {
      let delta = 0;
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') delta = 1;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') delta = -1;
      if (!delta) return;
      e.preventDefault();
      const destino = Math.min(5, Math.max(1, n + delta));
      calificarElegirEstrellas(clave, destino, contenedor, estado);
      const botones = contenedor.querySelectorAll('.calificar-estrella');
      if (botones[destino - 1]) botones[destino - 1].focus();
    });
    contenedor.appendChild(boton);
  }
}

/* --- Panel --- */
function calificarMostrarError(texto) {
  const el = calificarEl('calificar-error');
  if (!el) return;
  el.textContent = texto || '';
  el.hidden = !texto;
}

function calificarMostrarVista(vista) {
  const form = calificarEl('calificar-form');
  const mensaje = calificarEl('calificar-mensaje');
  const mesa = calificarEl('mesa-form');
  const menu = calificarEl('calificanos-menu');
  if (menu) menu.hidden = vista !== 'menu';
  if (form) form.hidden = vista !== 'form';
  if (mesa) mesa.hidden = vista !== 'mesa';
  if (mensaje) mensaje.hidden = vista !== 'mensaje';
}

function calificarMostrarMensaje(icono, titulo, texto, premio, progreso) {
  const set = (id, valor) => { const el = calificarEl(id); if (el) el.textContent = valor || ''; };
  set('calificar-mensaje-icono', icono);
  set('calificar-mensaje-titulo', titulo);
  set('calificar-mensaje-texto', texto);
  const progresoEl = calificarEl('calificar-mensaje-progreso');
  if (progresoEl) {
    progresoEl.textContent = progreso || '';
    progresoEl.hidden = !progreso;
  }
  const premioEl = calificarEl('calificar-mensaje-premio');
  if (premioEl) {
    premioEl.textContent = premio || '';
    premioEl.hidden = !premio;
  }
  calificarMostrarVista('mensaje');
}

function calificarMostrarEstado(estado, mensajeServidor) {
  const par = CALIFICAR_MENSAJES[estado] || CALIFICAR_MENSAJES.error;
  calificarMostrarMensaje('!', par[0], par[1] || mensajeServidor || '', '');
}

function calificarPrepararForm(info) {
  calificarEstado.comida = 0;
  calificarEstado.entrega = 0;
  calificarPintarEstrellas(calificarEl('calificar-comida'), 0);
  calificarPintarEstrellas(calificarEl('calificar-entrega'), 0);
  const comentario = calificarEl('calificar-comentario');
  if (comentario) comentario.value = '';
  const contador = calificarEl('calificar-contador');
  if (contador) contador.textContent = '0/500';
  calificarMostrarError('');
  const numero = calificarEl('calificar-numero');
  if (numero) {
    numero.textContent = info.numero_orden ? `Pedido ${String(info.numero_orden)}` : '';
    numero.hidden = !info.numero_orden;
  }
  const grupoEntrega = calificarEl('calificar-entrega-grupo');
  if (grupoEntrega) grupoEntrega.hidden = info.modalidad !== 'delivery';
  // El texto del medio punto solo se muestra si el servidor confirma que suma.
  const fid = calificarEl('calificar-fidelidad');
  if (fid) fid.hidden = info.suma_fidelidad !== true;
  const boton = calificarEl('calificar-enviar');
  if (boton) boton.disabled = false;
  calificarMostrarVista('form');
}

function calificarAbrirPanel(id, info) {
  const overlay = calificarEl('calificar-overlay');
  const panel = calificarEl('calificar-panel');
  if (!overlay || !panel) return;
  calificarEstado.pedidoId = id;
  calificarEstado.info = info || null;
  if (info && info.estado === 'ok') calificarPrepararForm(info);
  else calificarMostrarEstado(info && info.estado, info && info.mensaje);
  panel.setAttribute('aria-labelledby', 'calificar-titulo');
  calificarMostrarPanel();
}

// Abre el panel lateral (overlay + foco). La vista ya tiene que estar preparada.
function calificarMostrarPanel() {
  const overlay = calificarEl('calificar-overlay');
  const panel = calificarEl('calificar-panel');
  if (!overlay || !panel) return;
  if (!panel.classList.contains('abierto')) {
    calificarEstado.origenFoco = document.activeElement && document.activeElement !== document.body
      ? document.activeElement : null;
  }
  overlay.hidden = false;
  panel.hidden = false;
  void panel.offsetWidth;
  overlay.classList.add('visible');
  panel.classList.add('abierto');
  try { panel.focus({ preventScroll: true }); } catch (e) {}
}

function calificarCerrarPanel() {
  const overlay = calificarEl('calificar-overlay');
  const panel = calificarEl('calificar-panel');
  if (!overlay || !panel || panel.hidden) return;
  const origen = calificarEstado.origenFoco;
  calificarEstado.origenFoco = null;
  panel.classList.remove('abierto');
  overlay.classList.remove('visible');
  setTimeout(() => {
    overlay.hidden = true;
    panel.hidden = true;
    if (elementoEnfocableVisible(origen)) {
      try { origen.focus({ preventScroll: true }); } catch (e) {}
    }
  }, 250);
}

function calificarTextoPuntos(puntos) {
  const n = Number(puntos);
  if (n === 0.5) return 'medio punto';
  return `${String(n).replace('.', ',')} ${n === 1 ? 'punto' : 'puntos'}`;
}

function calificarProcesarRespuesta(data) {
  const id = calificarEstado.pedidoId;
  if (data && data.ok === true && data.estado === 'ok') {
    const puntos = Number(data.puntos_ganados) || 0;
    calificarOlvidarPedido(id);
    calificarOcultarCartel();
    try { fidelidadInvalidarCache(); fidelidadActualizarBarra(); } catch (e) {}
    calificarMostrarMensaje(
      '✓',
      '¡Gracias por tu calificación!',
      puntos > 0
        ? `Ganaste ${calificarTextoPuntos(puntos)} de fidelidad.`
        : 'Tu opinión nos ayuda a mejorar.',
      data.premio_generado === true
        ? '\u{1F381} ¡Desbloqueaste un premio! Lo ves en tu tarjeta de fidelidad.'
        : ''
    );
    return;
  }
  const estado = data && data.estado;
  if (estado === 'invalido' || estado === 'error' || !estado) {
    // Se queda en el formulario para poder corregir y reintentar.
    calificarMostrarError((data && data.mensaje) || 'No pudimos enviar tu calificación. Probá de nuevo en unos minutos.');
    return;
  }
  if (CALIFICAR_ESTADOS_FINALES.includes(estado)) {
    calificarOlvidarPedido(id);
    calificarOcultarCartel();
  }
  calificarMostrarEstado(estado, data && data.mensaje);
}

async function calificarEnviar(evento) {
  evento.preventDefault();
  if (calificarEstado.ocupado || !calificarEstado.pedidoId) return;
  if (!calificarEstado.comida) {
    calificarMostrarError('Elegí de 1 a 5 estrellas para la comida.');
    const primera = calificarEl('calificar-comida')?.querySelector('.calificar-estrella');
    if (primera) primera.focus();
    return;
  }
  const comentario = String(calificarEl('calificar-comentario')?.value || '').trim();
  if (comentario.length > 500) {
    calificarMostrarError('El comentario puede tener hasta 500 caracteres.');
    return;
  }
  const esDelivery = !!(calificarEstado.info && calificarEstado.info.modalidad === 'delivery');
  calificarMostrarError('');
  calificarEstado.ocupado = true;
  const boton = calificarEl('calificar-enviar');
  if (boton) boton.disabled = true;
  try {
    const data = await fidelidadRpc('calificar_pedido', {
      p_pedido_id: calificarEstado.pedidoId,
      p_comida: calificarEstado.comida,
      p_entrega: esDelivery && calificarEstado.entrega ? calificarEstado.entrega : null,
      p_comentario: comentario || null
    });
    calificarProcesarRespuesta(data);
  } catch (error) {
    console.warn('Calificación: no se pudo enviar.', error);
    calificarMostrarError('No pudimos enviar tu calificación. Probá de nuevo en unos minutos.');
  } finally {
    calificarEstado.ocupado = false;
    if (boton) boton.disabled = false;
  }
}

// Link personal ?calificar=<id>. Devuelve true si el parámetro estaba presente.
async function calificarAbrirDesdeUrl() {
  let crudo = null;
  try {
    const url = new URL(window.location.href);
    crudo = url.searchParams.get('calificar');
    if (crudo === null) return false;
    url.searchParams.delete('calificar');
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
  } catch (e) {
    return false;
  }
  const id = String(crudo || '').trim().toLowerCase();
  if (!CALIFICAR_UUID.test(id)) {
    calificarAbrirPanel(null, { estado: 'no_encontrado' });
    return true;
  }
  let info;
  try { info = await calificarConsultar(id); } catch (e) { info = { ok: false, estado: 'error' }; }
  calificarAbrirPanel(id, info);
  return true;
}

/* ===== Calificación de visita en mesa (033) ===== */
// QR: ?mesa=intendente-lascano (los de sucursales cerradas abren el de Oeste). Se identifica
// con el teléfono. El servidor decide si suma el medio punto (1 cada 2 días por
// fecha, 034) y devuelve el progreso; acá solo se muestra lo que responde.
const MESA_SUCURSALES = {
  'intendente-lascano': 'Oeste (Intendente Lascano)'
};
// QR y links viejos de sucursales cerradas (fijo: este código puede correr antes de cargar sucursales.json).
const MESA_CERRADAS = { 'maestro-quiroga': 'intendente-lascano' };
const mesaEstado = { sucursal: null, clave: null, comida: 0, atencion: 0, ocupado: false };

function mesaMostrarError(texto, campoTelefono) {
  const el = calificarEl('mesa-error');
  if (el) {
    el.textContent = texto || '';
    el.hidden = !texto;
  }
  calificarEl('mesa-telefono')?.classList.toggle('con-error', !!campoTelefono);
}

// clave = clave del QR (solo en memoria, nunca en la URL ni en storage). Sin clave el
// formulario es el del botón "Calificanos" y el aviso del punto es otro.
function mesaPrepararForm(sucursalId, clave) {
  mesaEstado.sucursal = sucursalId;
  mesaEstado.clave = clave || null;
  const aviso = calificarEl('mesa-aviso');
  if (aviso) {
    aviso.textContent = mesaEstado.clave
      ? 'Calificá y sumá medio punto de fidelidad \u{2B50}'
      : 'Si ya hiciste un pedido desde la página, calificar suma medio punto de fidelidad.';
  }
  calificarEl('calificar-panel')?.setAttribute('aria-labelledby', 'mesa-titulo');
  mesaEstado.comida = 0;
  mesaEstado.atencion = 0;
  calificarPintarEstrellas(calificarEl('mesa-comida'), 0);
  calificarPintarEstrellas(calificarEl('mesa-atencion'), 0);
  const tel = calificarEl('mesa-telefono');
  if (tel) {
    tel.value = '';
    const visible = `${EJEMPLO_TELEFONO_AR.slice(0, 3)} ${EJEMPLO_TELEFONO_AR.slice(3, 6)} ${EJEMPLO_TELEFONO_AR.slice(6)}`;
    tel.placeholder = `Ej: ${visible}`;
  }
  const com = calificarEl('mesa-comentario');
  if (com) com.value = '';
  const contador = calificarEl('mesa-contador');
  if (contador) contador.textContent = '0/500';
  const suc = calificarEl('mesa-sucursal');
  if (suc) suc.textContent = `Sucursal ${MESA_SUCURSALES[sucursalId]}`;
  mesaMostrarError('');
  const boton = calificarEl('mesa-enviar');
  if (boton) boton.disabled = false;
  calificarMostrarVista('mesa');
}

function mesaFmtPuntos(medios) {
  const n = Number(medios) / 2;
  return `${String(n).replace('.', ',')} ${n === 1 ? 'punto' : 'puntos'}`;
}

function mesaTextoPremio(prox) {
  if (!prox || typeof prox !== 'object') return '';
  if (prox.tipo === 'descuento_porcentaje' && Number(prox.valor) > 0) return `${Number(prox.valor)}% de descuento`;
  if (prox.tipo === 'producto_gratis') return prox.producto ? String(prox.producto) : 'un producto gratis';
  return 'tu próximo premio';
}

const MESA_MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto',
  'septiembre', 'octubre', 'noviembre', 'diciembre'];

// Texto cuando esta calificación no sumó punto. desde = 'yyyy-mm-dd' que manda el servidor
// (se arma a mano, sin Date, para que la zona horaria del celular no corra el día).
function mesaTextoSinPunto(desde) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(desde || ''));
  const mes = m ? MESA_MESES[Number(m[2]) - 1] : '';
  if (!mes) return 'Ya sumaste un punto hace poco.';
  return `Ya sumaste un punto hace poco. Podés volver a sumar desde el ${Number(m[3])} de ${mes}.`;
}

// Mensaje cuando la calificación se guardó pero no sumó punto, según el motivo del servidor.
function mesaTextoMotivo(data) {
  const motivo = data && data.motivo;
  if (motivo === 'sin_pedido') {
    return '¡Gracias por tu opinión! No sumaste medio punto porque todavía no hiciste ningún pedido desde la página. Cuando hagas uno, tus próximas calificaciones van a sumar.';
  }
  if (motivo === 'ventana') return mesaTextoSinPunto(data.proximo_punto_desde);
  return 'Gracias por tu opinión.';
}

function mesaProcesarRespuesta(data) {
  if (data && data.ok === true && data.estado === 'ok') {
    try { fidelidadInvalidarCache(); fidelidadActualizarBarra(); } catch (e) {}
    const suma = data.sumo_punto === true;
    let progreso = '';
    const medios = Number(data.medios_en_ciclo);
    const faltan = Number(data.faltan_medios);
    if (data.medios_en_ciclo !== null && data.medios_en_ciclo !== undefined
        && Number.isFinite(medios) && Number.isFinite(faltan)) {
      progreso = `Llevás ${mesaFmtPuntos(medios)} en tu ciclo de fidelidad. Te faltan ${mesaFmtPuntos(faltan)} para ${mesaTextoPremio(data.proximo_premio)}.`;
    }
    calificarMostrarMensaje(
      '✓',
      '¡Gracias por tu calificación!',
      suma
        ? 'Sumaste medio punto de fidelidad.'
        : mesaTextoMotivo(data),
      data.premio_generado === true
        ? '\u{1F381} ¡Desbloqueaste un premio! Lo ves en tu tarjeta de fidelidad.'
        : '',
      progreso
    );
    return;
  }
  const texto = (data && data.mensaje) || 'No pudimos enviar tu calificación. Probá de nuevo en unos minutos.';
  mesaMostrarError(texto, data && data.estado === 'invalido' && /tel[eé]fono/i.test(texto));
}

async function mesaEnviar(evento) {
  evento.preventDefault();
  if (mesaEstado.ocupado || !mesaEstado.sucursal) return;
  const inputTel = calificarEl('mesa-telefono');
  const tel = normalizarTelefonoAR(normalizarTelefono(inputTel?.value));
  if (!tel) {
    mesaMostrarError(MSG_TELEFONO_AR, true);
    inputTel?.focus();
    return;
  }
  if (!mesaEstado.comida) {
    mesaMostrarError('Elegí de 1 a 5 estrellas para la comida.');
    calificarEl('mesa-comida')?.querySelector('.calificar-estrella')?.focus();
    return;
  }
  if (!mesaEstado.atencion) {
    mesaMostrarError('Elegí de 1 a 5 estrellas para la atención.');
    calificarEl('mesa-atencion')?.querySelector('.calificar-estrella')?.focus();
    return;
  }
  const comentario = String(calificarEl('mesa-comentario')?.value || '').trim();
  if (comentario.length > 500) {
    mesaMostrarError('El comentario puede tener hasta 500 caracteres.');
    return;
  }
  mesaMostrarError('');
  mesaEstado.ocupado = true;
  const boton = calificarEl('mesa-enviar');
  if (boton) boton.disabled = true;
  try {
    const data = await fidelidadRpc('calificar_mesa', {
      p_sucursal: mesaEstado.sucursal,
      p_telefono: tel,
      p_comida: mesaEstado.comida,
      p_atencion: mesaEstado.atencion,
      p_comentario: comentario || null,
      p_clave: mesaEstado.clave || null
    });
    mesaProcesarRespuesta(data);
  } catch (error) {
    console.warn('Calificación de mesa: no se pudo enviar.', error);
    mesaMostrarError('No pudimos enviar tu calificación. Probá de nuevo en unos minutos.');
  } finally {
    mesaEstado.ocupado = false;
    if (boton) boton.disabled = false;
  }
}

// Link ?mesa=<sucursal>. Devuelve true si el parámetro estaba presente.
function mesaAbrirDesdeUrl() {
  let crudo = null;
  let clave = null;
  try {
    const url = new URL(window.location.href);
    crudo = url.searchParams.get('mesa');
    if (crudo === null) return false;
    // La clave del QR (&k=) se guarda solo en memoria y se saca de la URL.
    clave = String(url.searchParams.get('k') || '').trim().slice(0, 100) || null;
    url.searchParams.delete('mesa');
    url.searchParams.delete('k');
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
  } catch (e) {
    return false;
  }
  const panel = calificarEl('calificar-panel');
  let id = String(crudo || '').trim().toLowerCase();
  if (Object.prototype.hasOwnProperty.call(MESA_CERRADAS, id)) {
    id = MESA_CERRADAS[id];
    clave = null; // la clave del QR era de la otra sucursal: se califica como web
  }
  if (Object.prototype.hasOwnProperty.call(MESA_SUCURSALES, id)) {
    mesaPrepararForm(id, clave);
  } else {
    calificarMostrarMensaje(
      '!',
      'No encontramos esa sucursal',
      'Revisá que el código QR esté completo o pedile una mano a alguien del equipo.',
      '',
      ''
    );
    panel?.setAttribute('aria-labelledby', 'calificar-mensaje-titulo');
  }
  calificarMostrarPanel();
  return true;
}

/* --- Botón "Calificanos" del header (035) --- */
function calificanosAbrir() {
  const boton = calificarEl('calificanos-pedido');
  if (boton) boton.disabled = false;
  calificarMostrarVista('menu');
  calificarEl('calificar-panel')?.setAttribute('aria-labelledby', 'calificanos-titulo');
  calificarMostrarPanel();
}

// "Hice un pedido": abre la calificación del primer pedido de este celular que ya
// está entregado y sin calificar (lo decide el servidor); si no hay, avisa.
async function calificanosBuscarPedido() {
  const boton = calificarEl('calificanos-pedido');
  if (boton) boton.disabled = true;
  try {
    for (const item of calificarLeerGuardados().slice(0, 3)) {
      let info;
      try { info = await calificarConsultar(item.id); } catch (e) { continue; }
      const estado = info && info.estado;
      if (estado === 'ok') {
        calificarAbrirPanel(item.id, info);
        return;
      }
      if (CALIFICAR_ESTADOS_FINALES.includes(estado)) calificarOlvidarPedido(item.id);
    }
    calificarMostrarMensaje(
      'i',
      'Todavía no hay nada para calificar',
      'Cuando te entreguemos tu pedido te avisamos para que lo califiques.',
      '',
      ''
    );
    calificarEl('calificar-panel')?.setAttribute('aria-labelledby', 'calificar-mensaje-titulo');
  } finally {
    if (boton) boton.disabled = false;
  }
}

function calificanosIniciar() {
  calificarEl('btn-calificanos')?.addEventListener('click', calificanosAbrir);
  // Un solo local en funcionamiento: "Comí en el local" abre directo su formulario.
  calificarEl('calificanos-local')?.addEventListener('click', () => mesaPrepararForm('intendente-lascano', null));
  calificarEl('calificanos-pedido')?.addEventListener('click', () => {
    calificanosBuscarPedido().catch(() => {
      calificarMostrarEstado('error');
    });
  });
}

function calificarIniciar() {
  try {
    calificanosIniciar();
    calificarCrearEstrellas(calificarEl('mesa-comida'), 'comida', false, mesaEstado);
    calificarCrearEstrellas(calificarEl('mesa-atencion'), 'atencion', false, mesaEstado);
    calificarEl('mesa-form')?.addEventListener('submit', mesaEnviar);
    calificarEl('mesa-comentario')?.addEventListener('input', (e) => {
      const contador = calificarEl('mesa-contador');
      if (contador) contador.textContent = `${e.target.value.length}/500`;
    });
    calificarEl('mesa-telefono')?.addEventListener('input', (e) => {
      const normalizado = normalizarTelefono(e.currentTarget.value);
      if (normalizado !== e.currentTarget.value) e.currentTarget.value = normalizado;
      e.currentTarget.classList.remove('con-error');
    });
    calificarCrearEstrellas(calificarEl('calificar-comida'), 'comida', false);
    calificarCrearEstrellas(calificarEl('calificar-entrega'), 'entrega', true);
    calificarEl('calificar-form')?.addEventListener('submit', calificarEnviar);
    calificarEl('calificar-cerrar')?.addEventListener('click', calificarCerrarPanel);
    calificarEl('calificar-mensaje-cerrar')?.addEventListener('click', calificarCerrarPanel);
    calificarEl('calificar-overlay')?.addEventListener('click', calificarCerrarPanel);
    calificarEl('calificar-comentario')?.addEventListener('input', (e) => {
      const contador = calificarEl('calificar-contador');
      if (contador) contador.textContent = `${e.target.value.length}/500`;
    });
    calificarEl('calificar-cartel-abrir')?.addEventListener('click', () => {
      if (calificarEstado.cartelId) calificarAbrirPanel(calificarEstado.cartelId, calificarEstado.cartelInfo);
    });
    calificarEl('calificar-cartel-cerrar')?.addEventListener('click', () => {
      calificarOcultarCartel();
      try { window.sessionStorage.setItem(CALIFICAR_CLAVE_CERRADO, '1'); } catch (e) {}
    });
    document.addEventListener('keydown', (e) => {
      const panel = calificarEl('calificar-panel');
      if (!panel || panel.hidden) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        calificarCerrarPanel();
        return;
      }
      if (e.key !== 'Tab') return;
      const enfocables = Array.from(panel.querySelectorAll('button, textarea, input, [href]'))
        .filter((el) => !el.disabled && el.getClientRects().length);
      if (!enfocables.length) return;
      const primero = enfocables[0];
      const ultimo = enfocables[enfocables.length - 1];
      if (e.shiftKey && (document.activeElement === primero || document.activeElement === panel)) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primero.focus();
      }
    }, true);
    (mesaAbrirDesdeUrl() ? Promise.resolve(true) : calificarAbrirDesdeUrl()).then((abierto) => {
      if (!abierto) setTimeout(calificarRevisarCartel, 1500);
    }).catch(() => {});
  } catch (error) {
    console.warn('Calificación: no se pudo iniciar.', error);
  }
}

/* ===== Cartel de cupón (037) =====
 * El cartel no calcula ni decide nada: guarda el código como "pendiente" y en el
 * checkout lo valida con el mismo camino que el campo de cupón (validarCuponActual).
 * Solo dice "aplicado" cuando el servidor respondió ok. */
const CARTEL_CUPON_CLAVE_OCULTOS = 'pm_cartel_cupon_ocultos'; // localStorage: {CODIGO: 'cerrado'|'rechazado'|'usado'}
const CARTEL_CUPON_CLAVE_PENDIENTE = 'pm_cupon_pendiente';    // sessionStorage: {codigo, origen}
const CARTEL_CUPON_FORMATO = /^[A-Z0-9_-]{1,40}$/;

const cartelCupon = {
  cfg: null,          // respuesta de cartel_cupon_publico() o null
  pendiente: null,    // { codigo, origen: 'cartel' | 'url' }
  aplicado: false,    // true solo tras ok del servidor para el código pendiente
  ultimoIntento: '',  // "telefono|codigo": evita gastar intentos de valida_cupon
  timer: null,
  esMesa: false
};

function cartelCuponNormalizar(codigo) {
  const c = String(codigo || '').trim().toUpperCase();
  return CARTEL_CUPON_FORMATO.test(c) ? c : '';
}

function cartelCuponLeerOcultos() {
  try {
    const obj = JSON.parse(window.localStorage.getItem(CARTEL_CUPON_CLAVE_OCULTOS) || '{}');
    return obj && typeof obj === 'object' && !Array.isArray(obj) ? obj : {};
  } catch (e) { return {}; }
}

function cartelCuponOcultarCodigo(codigo, motivo) {
  try {
    const obj = cartelCuponLeerOcultos();
    obj[codigo] = motivo;
    const claves = Object.keys(obj);
    while (claves.length > 20) delete obj[claves.shift()];
    window.localStorage.setItem(CARTEL_CUPON_CLAVE_OCULTOS, JSON.stringify(obj));
  } catch (e) {}
}

function cartelCuponGuardarPendiente(p) {
  cartelCupon.pendiente = p;
  cartelCupon.aplicado = false;
  cartelCupon.ultimoIntento = '';
  try {
    if (p) window.sessionStorage.setItem(CARTEL_CUPON_CLAVE_PENDIENTE, JSON.stringify(p));
    else window.sessionStorage.removeItem(CARTEL_CUPON_CLAVE_PENDIENTE);
  } catch (e) {}
}

// ¿Es una visita de mesa? (?modo=mesa, ?mesa=, ?solo-carta). Se lee antes de que
// mesaAbrirDesdeUrl saque ?mesa de la URL. También saca ?cupon= de la URL.
function cartelCuponLeerURL() {
  let codigoUrl = '';
  try {
    const url = new URL(window.location.href);
    const p = url.searchParams;
    const modo = p.get('modo') || p.get('mode') || p.get('tipo') || '';
    const desactivado = (v) => ['0', 'false', 'no'].includes(String(v || '').trim().toLowerCase());
    cartelCupon.esMesa = normalizarModoURL(modo) === 'mesa'
      || (p.has('mesa') && !desactivado(p.get('mesa')))
      || (p.has('solo-carta') && !desactivado(p.get('solo-carta')));
    if (p.has('cupon')) {
      codigoUrl = cartelCuponNormalizar(p.get('cupon'));
      p.delete('cupon');
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    }
  } catch (e) {}
  return codigoUrl;
}

function cartelCuponFormatoMonto(n) {
  return '$' + Math.round(Number(n) || 0).toLocaleString('es-AR');
}

// "20% OFF" / "$2.000 OFF"
function cartelCuponResumen(cfg) {
  if (!cfg) return '';
  const valor = Number(cfg.valor) || 0;
  return cfg.tipo === 'porcentaje' ? `${valor}% OFF` : `${cartelCuponFormatoMonto(valor)} OFF`;
}

// Mismo texto por defecto que arma el admin (admin.js: cartelCuponTextoDefecto)
function cartelCuponTextoDefecto(cfg) {
  let t = cartelCuponResumen(cfg);
  if (cfg.primera_compra) t += ' en tu primer pedido';
  if (Number(cfg.compra_minima) > 0) t += ` (mínimo ${cartelCuponFormatoMonto(cfg.compra_minima)})`;
  return `${t} con el código ${cfg.codigo} · Tocá para aplicar`;
}

// Píldora del landing (texto por defecto en 2 partes; admin.js: cartelCuponTextoPortada)
// título grande "20% OFF" y debajo "Código X" (+ aclaraciones si las hay).
function cartelCuponTextoPortada(cfg) {
  let sub = cfg.primera_compra ? `en tu primer pedido · código ${cfg.codigo}` : `Código ${cfg.codigo}`;
  if (Number(cfg.compra_minima) > 0) sub += ` · mín. ${cartelCuponFormatoMonto(cfg.compra_minima)}`;
  return { titulo: cartelCuponResumen(cfg), sub };
}

// Línea chica del cartel de portada, según usos_por_cliente del cupón (043).
// Sin límite, o sin la 043 aplicada (null), no hay línea.
function cartelCuponNotaUsos(cfg) {
  const n = cfg.usos_por_cliente;
  if (!(n >= 1)) return '';
  const usos = n === 1 ? 'Un solo uso' : `Hasta ${n} usos`;
  return `${usos} por cliente · se aplica al pedir`;
}

// Estado del cartel de portada: null (oculto) | 'ofrecer' | 'listo' | 'aplicado'.
// Se muestra siempre que el cupón esté activo; si ya lo usó, lo rechaza el servidor.
function cartelCuponEstadoPortada() {
  // usos_por_cliente = 0: nadie podría usarlo.
  if (cartelCupon.esMesa || !cartelCupon.cfg || cartelCupon.cfg.usos_por_cliente === 0) return null;
  const pend = cartelCupon.pendiente && cartelCupon.pendiente.codigo === cartelCupon.cfg.codigo;
  if (pend && cartelCupon.aplicado) return 'aplicado';
  return pend ? 'listo' : 'ofrecer';
}

// Estado del cartel de la carta: además, cerrado, rechazado o usado en este navegador lo oculta.
function cartelCuponEstado() {
  if (cartelCupon.esMesa || !cartelCupon.cfg) return null;
  const codigo = cartelCupon.cfg.codigo;
  if (Object.prototype.hasOwnProperty.call(cartelCuponLeerOcultos(), codigo)) return null;
  const pend = cartelCupon.pendiente && cartelCupon.pendiente.codigo === codigo;
  if (pend && cartelCupon.aplicado) return 'aplicado';
  return pend ? 'listo' : 'ofrecer';
}

function cartelCuponRender() {
  try {
    const estado = cartelCuponEstado();
    const cfg = cartelCupon.cfg;
    let texto = '';
    if (estado === 'ofrecer') texto = cfg.texto || cartelCuponTextoDefecto(cfg);
    else if (estado === 'listo') texto = `✓ ${cfg.codigo} activado · ${cartelCuponResumen(cfg)}`;
    else if (estado === 'aplicado') texto = `✓ ${cfg.codigo} aplicado · ${cartelCuponResumen(cfg)}`;
    // Portada: título, sub, aria y nota de usos. Texto del admin = título único; vacío = 2 líneas.
    const estadoPortada = cartelCuponEstadoPortada();
    const portada = { titulo: '', sub: '', aria: '', propio: false, nota: '' };
    if (estadoPortada === 'ofrecer') {
      if (cfg.texto) {
        portada.titulo = cfg.texto; portada.propio = true; portada.aria = `${cfg.texto}. Aplicar cupón`;
      } else {
        const d = cartelCuponTextoPortada(cfg);
        portada.titulo = d.titulo; portada.sub = d.sub; portada.aria = `${d.titulo} ${d.sub}. Aplicar cupón`;
      }
      portada.nota = cartelCuponNotaUsos(cfg);
    } else if (estadoPortada === 'listo') {
      portada.titulo = `✓ Cupón ${cfg.codigo} activado`;
      portada.sub = 'Se valida al hacer tu pedido';
    } else if (estadoPortada === 'aplicado') {
      portada.titulo = `✓ Cupón ${cfg.codigo} aplicado`;
    }

    document.querySelectorAll('[data-cartel-cupon]').forEach((caja) => {
      const enCarta = caja.dataset.cartelCupon === 'carta';
      // En la carta no se muestra en modo mesa (solo lectura, sin pedidos).
      const mostrar = enCarta
        ? !!estado && !esCartaSoloLectura()
        : !!estadoPortada;
      const estadoCaja = enCarta ? estado : estadoPortada;
      caja.hidden = !mostrar;
      caja.classList.toggle('cartel-cupon-ok', estadoCaja === 'listo' || estadoCaja === 'aplicado');
      const accion = caja.querySelector('[data-cc-accion]');
      if (accion && enCarta) {
        // Carta: una sola línea. Ofrecer = línea roja con chip APLICAR; listo/aplicado = versión mínima.
        const textoEl = accion.querySelector('[data-cc-texto]');
        if (textoEl) textoEl.textContent = texto;
        const chip = accion.querySelector('[data-cc-chip]');
        if (chip) chip.hidden = estado !== 'ofrecer';
        const cerrar = caja.querySelector('[data-cc-cerrar]');
        if (cerrar) cerrar.hidden = estado !== 'ofrecer';
        if (estado === 'ofrecer') accion.setAttribute('aria-label', `${texto}. Aplicar cupón`);
        else accion.removeAttribute('aria-label');
        accion.disabled = estado !== 'ofrecer';
      } else if (accion) {
        // El "·" queda pegado a la palabra anterior (no abre la 2ª línea al partirse).
        accion.querySelector('[data-cc-titulo]').textContent = portada.titulo.replace(' · ', '\u00A0· ');
        accion.querySelector('[data-cc-sub]').textContent = portada.sub;
        if (portada.aria) accion.setAttribute('aria-label', portada.aria);
        else accion.removeAttribute('aria-label');
        accion.disabled = estadoPortada !== 'ofrecer';
        const nota = caja.querySelector('[data-cc-nota]');
        if (nota) {
          nota.textContent = portada.nota;
          nota.hidden = !portada.nota;
        }
        caja.classList.toggle('cupon-pildora-listo', estadoPortada === 'listo' || estadoPortada === 'aplicado');
        caja.classList.toggle('cupon-pildora-propio', portada.propio);
      }
    });
    if (estado || estadoPortada) pmTrackUnaVez(`cartel_cupon_visto|${cfg.codigo}`, 'cartel_cupon_visto', { coupon: pmCodigoCupon(cfg.codigo) });
  } catch (e) {
    console.warn('Cartel de cupón: no se pudo mostrar.', e);
  }
  portadaFilaActualizar();
}

function cartelCuponTocarAplicar() {
  const cfg = cartelCupon.cfg;
  if (!cfg || cartelCuponEstadoPortada() !== 'ofrecer') return;
  pmTrack('cartel_cupon_click_aplicar', { coupon: pmCodigoCupon(cfg.codigo), origen: 'cartel' });
  cartelCuponGuardarPendiente({ codigo: cfg.codigo, origen: 'cartel' });
  cartelCuponRender();
  // Si el checkout ya está abierto, se carga y valida ahí mismo.
  const panel = document.getElementById('checkout-panel');
  if (panel && !panel.hidden) cartelCuponAlAbrirCheckout();
}

function cartelCuponCerrar() {
  const cfg = cartelCupon.cfg;
  if (!cfg) return;
  pmTrack('cartel_cupon_cerrado', { coupon: pmCodigoCupon(cfg.codigo), estado: cartelCuponEstado() || 'oculto' });
  // Cerrar el cartel no saca el código pendiente: se sigue aplicando al pagar.
  cartelCuponOcultarCodigo(cfg.codigo, 'cerrado');
  cartelCuponRender();
}

// Valida el código pendiente con el camino normal del campo de cupón, solo si ya
// están teléfono, sucursal y carrito, y una sola vez por teléfono+código.
function cartelCuponIntentarValidar() {
  const p = cartelCupon.pendiente;
  const panel = document.getElementById('checkout-panel');
  if (!p || !panel || panel.hidden) return;
  if (cuponAplicado || cuponValidandoEnCurso || premioElegido) return;
  if (!cartaActualSucursalId || !CARRITO.length) return;
  const tel = normalizarTelefonoAR(document.getElementById('cliente-telefono')?.value);
  if (!tel) return;
  const clave = `${tel}|${p.codigo}`;
  if (clave === cartelCupon.ultimoIntento) return;
  cartelCupon.ultimoIntento = clave;
  const input = document.getElementById('cliente-cupon');
  if (input && !input.value.trim()) input.value = p.codigo;
  validarCuponActual(p.codigo);
}

function cartelCuponProgramarValidar() {
  if (!cartelCupon.pendiente) return;
  clearTimeout(cartelCupon.timer);
  cartelCupon.timer = setTimeout(cartelCuponIntentarValidar, 600);
}

function cartelCuponAlAbrirCheckout() {
  const p = cartelCupon.pendiente;
  if (!p) return;
  cartelCupon.ultimoIntento = '';
  const input = document.getElementById('cliente-cupon');
  if (input && !input.value.trim()) input.value = p.codigo;
  cartelCuponProgramarValidar();
}

// Rechazos que no cambian aunque el cliente toque el carrito, el pago o la entrega.
function cartelCuponRechazoDefinitivo(mensaje) {
  const m = String(mensaje || '').normalize('NFD').replace(new RegExp('[\\u0300-\\u036f]', 'g'), '').toLowerCase().trim();
  if (m === 'el cupon no es valido.' || m === 'el cupon no es valido') return true;
  return ['vencido', 'ya_usado', 'primera_compra', 'sin_usos', 'fuera_de_vigencia'].includes(pmMotivoCupon(mensaje));
}

// Lo llama validarCuponActual con la respuesta del servidor (data).
function cartelCuponTrasValidar(codigo, ok, data) {
  try {
    const p = cartelCupon.pendiente;
    const cfg = cartelCupon.cfg;
    if (ok) {
      if (p && p.codigo === codigo) {
        if (!cartelCupon.aplicado) {
          pmTrack('cartel_cupon_aplicado', { coupon: pmCodigoCupon(codigo), origen: p.origen });
        }
        cartelCupon.aplicado = true;
      }
    } else if (p && p.codigo === codigo) {
      cartelCupon.aplicado = false;
      if (cartelCuponRechazoDefinitivo(data && data.mensaje)) {
        // El mensaje de error ya lo mostró validarCuponActual en el checkout.
        cartelCuponOcultarCodigo(codigo, 'rechazado');
        cartelCuponGuardarPendiente(null);
      }
    } else if (cfg && cfg.codigo === codigo && cartelCuponRechazoDefinitivo(data && data.mensaje)) {
      cartelCuponOcultarCodigo(codigo, 'rechazado');
    }
    cartelCuponRender();
  } catch (e) {}
}

// El cliente tocó "Quitar" en el cupón del checkout: deja de estar pendiente.
function cartelCuponQuitadoPorCliente() {
  if (!cartelCupon.pendiente) return;
  cartelCuponGuardarPendiente(null);
  cartelCuponRender();
}

// Pedido confirmado con el cupón: no se ofrece más en este navegador.
function cartelCuponTrasPedido(codigo) {
  const c = cartelCuponNormalizar(codigo);
  if (!c) return;
  cartelCuponOcultarCodigo(c, 'usado');
  if (cartelCupon.pendiente && cartelCupon.pendiente.codigo === c) cartelCuponGuardarPendiente(null);
  cartelCuponRender();
}

async function cartelCuponIniciar() {
  try {
    const codigoUrl = cartelCuponLeerURL();
    if (cartelCupon.esMesa) return;

    // Pendiente de esta pestaña (sobrevive a recargas)
    try {
      const guardado = JSON.parse(window.sessionStorage.getItem(CARTEL_CUPON_CLAVE_PENDIENTE) || 'null');
      const c = guardado && cartelCuponNormalizar(guardado.codigo);
      if (c) cartelCupon.pendiente = { codigo: c, origen: guardado.origen === 'url' ? 'url' : 'cartel' };
    } catch (e) {}

    // ?cupon=CODIGO: queda pendiente salvo que ya lo haya rechazado el servidor o se haya usado
    if (codigoUrl) {
      const motivo = cartelCuponLeerOcultos()[codigoUrl];
      if (motivo !== 'rechazado' && motivo !== 'usado') {
        // Sin evento de "toque": el que mide el link es cartel_cupon_aplicado con origen 'url'.
        cartelCuponGuardarPendiente({ codigo: codigoUrl, origen: 'url' });
      }
    }

    document.querySelectorAll('[data-cartel-cupon]').forEach((caja) => {
      caja.querySelector('[data-cc-accion]')?.addEventListener('click', cartelCuponTocarAplicar);
      caja.querySelector('[data-cc-cerrar]')?.addEventListener('click', cartelCuponCerrar);
    });
    const tel = document.getElementById('cliente-telefono');
    tel?.addEventListener('input', cartelCuponProgramarValidar);
    tel?.addEventListener('blur', cartelCuponProgramarValidar);
    document.getElementById('btn-quitar-cupon')?.addEventListener('click', cartelCuponQuitadoPorCliente);

    // Solo se muestra si el servidor dice que está activo y vigente.
    const data = await fidelidadRpc('cartel_cupon_publico', {});
    const codigo = data && cartelCuponNormalizar(data.codigo);
    if (!codigo || !['porcentaje', 'monto_fijo'].includes(data.tipo)) return;
    cartelCupon.cfg = {
      codigo,
      texto: typeof data.texto === 'string' ? data.texto.trim().slice(0, 160) : '',
      tipo: data.tipo,
      valor: Number(data.valor) || 0,
      primera_compra: data.primera_compra === true,
      compra_minima: Number(data.compra_minima) || 0,
      // Sin la 043 la clave no viene: queda null y no se muestra la nota.
      usos_por_cliente: Number.isInteger(data.usos_por_cliente) ? data.usos_por_cliente : null
    };
    cartelCuponRender();
  } catch (error) {
    // Sin la 037 aplicada, sin red o con la RPC fallando: no hay cartel.
    console.warn('Cartel de cupón: no disponible.', error);
  } finally {
    portadaFilaListo('cupon');
  }
}

cartelCuponIniciar();
calificarIniciar();

/* ===== Inicio ===== */
aplicarConfiguracionMarca();
cargarConfiguracionApp();
sucursalesPromesa = cargarSucursales();