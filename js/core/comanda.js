/* Comanda para la cocina (impresora térmica de rollo). Solo la usa el admin.
 *
 * SIN precios: ni unitario, ni total, ni envío, ni descuento, ni pago, ni cupón. Blanco y negro puro.
 * ANCHO DEL ROLLO: 58 u 80 mm. Se elige en admin > Sitio (config_negocio, clave "comanda_ancho");
 * COMANDA_ANCHO_MM es solo el valor por defecto si todavía no se eligió nada.
 *
 * Alto automático: Chrome/Edge ignoran "@page { size: 80mm auto }", así que se mide el alto del
 * contenido justo antes de imprimir y se escribe "@page { size: <ancho>mm <alto>mm; margin: 0 }"
 * (alto = contenido + AIRE_CORTE_MM para poder cortar). Los estilos están en admin.css (.comanda-*).
 * Todo texto del pedido va escapado con PM.escaparHtml. */
(function () {
  'use strict';

  var COMANDA_ANCHO_MM = 80;       // por defecto
  var ANCHOS = [58, 80];
  var AIRE_CORTE_MM = 8;           // papel en blanco debajo, para cortar
  var CLAVE_CONFIG = 'comanda_ancho';
  var CLAVE_CACHE = 'pm_comanda_ancho';
  var ZONA = 'America/Argentina/Buenos_Aires';

  function normalizarAncho(valor) {
    var n = Number(valor && typeof valor === 'object' ? valor.mm : valor);
    return ANCHOS.indexOf(n) !== -1 ? n : COMANDA_ANCHO_MM;
  }

  function anchoGuardado() {
    try { return normalizarAncho(window.localStorage.getItem(CLAVE_CACHE)); } catch (e) { return COMANDA_ANCHO_MM; }
  }
  function recordarAncho(mm) {
    try { window.localStorage.setItem(CLAVE_CACHE, String(normalizarAncho(mm))); } catch (e) {}
  }

  function esc(texto) { return window.PM.escaparHtml(texto === undefined || texto === null ? '' : String(texto)); }

  function partes(fecha, opciones) {
    var o = {};
    new Intl.DateTimeFormat('es-AR', Object.assign({ timeZone: ZONA }, opciones)).formatToParts(fecha)
      .forEach(function (p) { o[p.type] = p.value; });
    return o;
  }
  function hora(iso) {
    var f = new Date(iso);
    if (!isFinite(f.getTime())) return '';
    var p = partes(f, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    return p.hour + ':' + p.minute;
  }
  function diaCorto(f) { // "2026-12-27"
    var p = partes(f, { year: 'numeric', month: '2-digit', day: '2-digit' });
    return p.year + '-' + p.month + '-' + p.day;
  }
  function etiquetaDia(iso) {
    var f = new Date(iso);
    var p = partes(f, { weekday: 'short', day: '2-digit', month: '2-digit' });
    return (p.weekday + ' ' + p.day + '/' + p.month).replace('.', '').toUpperCase();
  }

  function etiquetaModalidad(m) {
    var v = String(m || '').toLowerCase();
    if (v === 'delivery') return 'ENVÍO';
    if (v === 'retiro') return 'RETIRO';
    if (v === 'mesa') return 'MESA';
    return String(m || '').toUpperCase();
  }

  // "1/2 NAPOLITANA": la mitad se marca con un recuadro
  function nombreItem(nombre) {
    var t = String(nombre || 'Producto').toUpperCase();
    var m = /^(1\/2)\s+(.*)$/.exec(t);
    return m ? '<span class="comanda-mitad">1/2</span> ' + esc(m[2]) : esc(t);
  }

  function htmlItem(item) {
    var cant = Math.max(0, Math.floor(Number(item && item.cantidad) || 0));
    var extras = [];
    if (item && item.variacion && item.variacion.nombre) extras.push(esc(item.variacion.nombre));
    if (item && Array.isArray(item.adicionales)) {
      item.adicionales.forEach(function (a) { if (a && a.nombre) extras.push('+ ' + esc(a.nombre)); });
    }
    return '<li class="comanda-item"><span class="comanda-cant">' + cant + '</span>' +
      '<span class="comanda-prod">' + nombreItem(item && item.nombre) +
      extras.map(function (x) { return '<span class="comanda-extra">' + x + '</span>'; }).join('') +
      '</span></li>';
  }

  // Contenido de la comanda (HTML ya escapado). Sin ningún dato de dinero.
  function html(pedido) {
    var items = Array.isArray(pedido && pedido.items_snapshot) ? pedido.items_snapshot : [];
    var esEnvio = String(pedido.modalidad || '').toLowerCase() === 'delivery';
    var salida = '';
    salida += '<div class="comanda-cab"><span class="comanda-numero">' + esc(pedido.numero_orden || 'S/N') + '</span>' +
      '<span class="comanda-hora">' + esc(hora(pedido.created_at)) + '</span></div>';
    salida += '<div class="comanda-modalidad">' + esc(etiquetaModalidad(pedido.modalidad)) + '</div>';
    if (pedido.programado_para) {
      var hoy = diaCorto(new Date()) === diaCorto(new Date(pedido.programado_para));
      salida += '<div class="comanda-programado"><span>PROGRAMADO PARA</span><strong>' + esc(hora(pedido.programado_para)) + '</strong>' +
        (hoy ? '' : '<span>' + esc(etiquetaDia(pedido.programado_para)) + '</span>') + '</div>';
    }
    salida += '<ul class="comanda-items">' +
      (items.length ? items.map(htmlItem).join('') : '<li class="comanda-vacio">Sin ítems</li>') + '</ul>';
    if (pedido.notas && String(pedido.notas).trim()) {
      salida += '<div class="comanda-notas"><span>ACLARACIÓN</span><p>' + esc(String(pedido.notas).trim()) + '</p></div>';
    }
    salida += '<div class="comanda-pie">';
    if (pedido.cliente_nombre) salida += '<p>Cliente: ' + esc(pedido.cliente_nombre) + '</p>';
    if (esEnvio && pedido.direccion) salida += '<p>Dirección: ' + esc(pedido.direccion) + '</p>';
    salida += '</div>';
    return salida;
  }

  function estiloPagina(id, css) {
    var s = document.getElementById(id);
    if (!s) { s = document.createElement('style'); s.id = id; document.head.appendChild(s); }
    s.textContent = css;
    return s;
  }

  // Imprime la comanda de un pedido. contenedor = #pedido-comanda (en admin.html).
  function imprimir(pedido, mm) {
    var cont = document.getElementById('pedido-comanda');
    if (!cont || !pedido) return false;
    var ancho = normalizarAncho(mm);
    cont.className = 'admin-pedido-comanda comanda-' + ancho;
    cont.style.setProperty('--comanda-ancho', ancho + 'mm');
    cont.innerHTML = html(pedido);
    document.body.classList.add('admin-imprimiendo-comanda');
    try {
      // Alto del contenido medido con el ancho real del papel (px de CSS -> mm)
      var altoMm = Math.ceil(cont.getBoundingClientRect().height * 25.4 / 96) + AIRE_CORTE_MM;
      estiloPagina('pm-comanda-pagina', '@page { size: ' + ancho + 'mm ' + altoMm + 'mm; margin: 0; }');
      window.print();
    } finally {
      document.body.classList.remove('admin-imprimiendo-comanda');
      var s = document.getElementById('pm-comanda-pagina');
      if (s) s.remove();
      cont.innerHTML = '';
    }
    return true;
  }

  // Pedido inventado, para probar el ancho sin tocar nada real
  function pedidoDePrueba() {
    return {
      numero_orden: 'PM-0000', created_at: new Date().toISOString(), modalidad: 'delivery',
      cliente_nombre: 'Prueba de impresión', direccion: 'Calle de prueba 123', notas: 'Esto es una prueba: sin cebolla.',
      items_snapshot: [
        { cantidad: 2, nombre: 'Muzzarella', adicionales: [{ nombre: 'Extra queso' }] },
        { cantidad: 1, nombre: '1/2 Napolitana' }, { cantidad: 1, nombre: '1/2 Fugazzeta' },
        { cantidad: 3, nombre: 'Hamburguesa completa', variacion: { nombre: 'Doble carne' }, adicionales: [{ nombre: 'Huevo' }, { nombre: 'Panceta' }] }
      ]
    };
  }

  window.PM_COMANDA = {
    COMANDA_ANCHO_MM: COMANDA_ANCHO_MM, ANCHOS: ANCHOS, AIRE_CORTE_MM: AIRE_CORTE_MM, CLAVE_CONFIG: CLAVE_CONFIG,
    normalizarAncho: normalizarAncho, anchoGuardado: anchoGuardado, recordarAncho: recordarAncho,
    html: html, imprimir: imprimir, pedidoDePrueba: pedidoDePrueba
  };
})();
