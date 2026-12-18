/* Tema navideño (038). El interruptor es config_negocio 'tema_navidad' {activo}.
 * El script inline de index.html pone la clase con el último valor conocido (sin
 * parpadeo); acá se confirma con el servidor y se maneja la nieve.
 * Vista previa: ?tema=navidad (solo en esa pestaña; ?tema=normal la saca).
 *
 * Efectos: ráfaga al tocar los botones de entrada y trineo en "pedido recibido"
 * o "programado". Para otra pantalla de confirmación:
 *   window.PMNavidad.lanzarTrineo()
 * No hace nada (devuelve false) con el tema apagado, con "reducir movimiento",
 * ahorro de datos o en equipos flojos. Si la página está oculta, espera. */
(function () {
  'use strict';

  var CLASE = 'tema-navidad';
  var CLAVE_ACTIVO = 'pm_tema_navidad'; // localStorage: '1' si el servidor dijo activo
  var CLAVE_VISTA = 'pm_tema_vista';    // sessionStorage: vista previa
  // Ventanas sobre las que no tiene que haber nieve
  var VENTANAS = ['carta-panel', 'checkout-panel', 'pedido-recibido', 'calificar-panel',
    'confirmacion-panel', 'modal-adicionales', 'modal-mapa-fullscreen', 'encargos-panel'];

  var nieve = null;
  var reducir = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  function enVistaPrevia() {
    try {
      var q = new URLSearchParams(window.location.search).get('tema');
      if (q) return q === 'navidad';
      return window.sessionStorage.getItem(CLAVE_VISTA) === '1';
    } catch (e) { return false; }
  }

  function guardarCache(activo) {
    try {
      if (activo) window.localStorage.setItem(CLAVE_ACTIVO, '1');
      else window.localStorage.removeItem(CLAVE_ACTIVO);
    } catch (e) {}
  }

  // "Reducir movimiento" o ahorro de datos: sin animaciones.
  function sinMovimiento() {
    if (reducir && reducir.matches) return true;
    var red = navigator.connection;
    return !!(red && red.saveData);
  }

  function equipoFlojo() {
    var nucleos = navigator.hardwareConcurrency || 4;
    var memoria = navigator.deviceMemory || 4;
    return nucleos <= 2 || memoria <= 2;
  }

  // Pocos copos; ninguno con "reducir movimiento" o ahorro de datos.
  function cantidadCopos() {
    if (sinMovimiento()) return 0;
    if (equipoFlojo()) return 8;
    return window.innerWidth < 768 ? 15 : 30;
  }

  function crearNieve() {
    if (nieve) return;
    var total = cantidadCopos();
    if (!total) return;
    nieve = document.createElement('div');
    nieve.className = 'pm-nieve';
    nieve.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < total; i++) {
      var copo = document.createElement('i');
      var lado = (2 + Math.random() * 3).toFixed(1) + 'px';
      var duracion = 10 + Math.random() * 9;
      copo.style.left = ((i + Math.random()) * 100 / total).toFixed(2) + '%';
      copo.style.width = lado;
      copo.style.height = lado;
      copo.style.opacity = (0.35 + Math.random() * 0.4).toFixed(2);
      copo.style.animationDuration = duracion.toFixed(1) + 's';
      // Retraso negativo: ya hay copos repartidos desde el primer momento
      copo.style.animationDelay = (-Math.random() * duracion).toFixed(1) + 's';
      copo.style.setProperty('--deriva', Math.round(Math.random() * 60 - 30) + 'px');
      nieve.appendChild(copo);
    }
    document.body.appendChild(nieve);
    actualizarNieve();
  }

  function quitarNieve() {
    if (!nieve) return;
    nieve.remove();
    nieve = null;
  }

  // Oculta con una ventana abierta; pausa con la pestaña en segundo plano.
  function actualizarNieve() {
    if (!nieve) return;
    var hayVentana = VENTANAS.some(function (id) {
      var el = document.getElementById(id);
      return !!el && !el.hidden;
    });
    nieve.hidden = hayVentana;
    nieve.classList.toggle('pm-nieve-pausa', document.hidden);
  }

  /* ----- Ráfaga al tocar los botones de entrada -----
     Solo estos. El de abajo en la carta (WhatsApp / "VER PEDIDO") queda afuera. */
  var BOTONES = '[data-pedi-aca], .btn-hero-cta, [data-accion="ver-carta"], ' +
    '.botones-pedido .btn-whatsapp, .botones-pedido a[href*="pedix"]';
  var MAX_RAFAGAS = 2;
  var rafagas = [];

  var COPO = '<svg viewBox="0 0 20 20"><path d="M10 1v18M2.2 5.500l15.600 9M2.200 14.500l15.600-9" ' +
    'fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/></svg>';
  var ESTRELLA = '<svg viewBox="0 0 20 20"><path d="M10 0l2.600 7.400L20 10l-7.400 2.600L10 20l-2.600-7.400' +
    'L0 10l7.400-2.600z" fill="currentColor"/></svg>';
  var COLORES = ['--navidad-dorado', '--navidad-blanco', '--navidad-rojo', '--navidad-verde'];

  function quitarRafaga(capa) {
    var i = rafagas.indexOf(capa);
    if (i !== -1) rafagas.splice(i, 1);
    capa.remove();
  }

  function crearRafaga(x, y) {
    var total = equipoFlojo() ? 6 : 12;
    if (rafagas.length >= MAX_RAFAGAS) quitarRafaga(rafagas[0]);
    var capa = document.createElement('div');
    capa.className = 'pm-rafaga';
    capa.setAttribute('aria-hidden', 'true');
    capa.style.left = x + 'px';
    capa.style.top = y + 'px';
    for (var i = 0; i < total; i++) {
      var chispa = document.createElement('i');
      var angulo = (i + Math.random() * 0.6) * 2 * Math.PI / total;
      var radio = 34 + Math.random() * 34;
      var lado = Math.round(9 + Math.random() * 7) + 'px';
      chispa.innerHTML = i % 2 ? ESTRELLA : COPO; // SVG fijo, sin datos externos
      chispa.style.width = lado;
      chispa.style.height = lado;
      chispa.style.color = 'var(' + COLORES[i % COLORES.length] + ')';
      chispa.style.setProperty('--dx', Math.round(Math.cos(angulo) * radio) + 'px');
      chispa.style.setProperty('--dy', Math.round(Math.sin(angulo) * radio) + 'px');
      capa.appendChild(chispa);
    }
    document.body.appendChild(capa);
    rafagas.push(capa);
    setTimeout(function () { quitarRafaga(capa); }, 600);
  }

  // Solo dibuja: no frena el evento ni demora lo que hace el botón.
  function alTocar(e) {
    try {
      if (!document.body.classList.contains(CLASE) || sinMovimiento()) return;
      var boton = e.target && e.target.closest ? e.target.closest(BOTONES) : null;
      if (!boton) return;
      var x = e.clientX;
      var y = e.clientY;
      if (!e.detail) { // con teclado: desde el centro del botón
        var caja = boton.getBoundingClientRect();
        x = caja.left + caja.width / 2;
        y = caja.top + caja.height / 2;
      }
      crearRafaga(x, y);
    } catch (err) {}
  }

  /* ----- Trineo ----- */
  var trineo = null;
  var trineoPendiente = false;
  var relojTrineo = null;

  function reno(x) {
    return '<g transform="translate(' + x + ' 0)">' +
      '<path d="M37 21l-3-11M35 15l-6-3M39 20l4-11M41 14l6-2" fill="none" style="stroke:var(--navidad-dorado)" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M10 42L2 55M16 43l-1 14M30 43l7 12M35 40l12 10" fill="none" stroke="#8a5a32" stroke-width="3.500" stroke-linecap="round"/>' +
      '<ellipse cx="22" cy="39" rx="16" ry="8" fill="#a8703f"/>' +
      '<path d="M30 36l5-14 8 3-5 15z" fill="#a8703f"/>' +
      '<ellipse cx="42" cy="25" rx="8" ry="5.500" fill="#a8703f"/>' +
      '<circle cx="50" cy="26" r="2.600" style="fill:var(--navidad-rojo)"/>' +
      '<path d="M30 33l9 3" style="stroke:var(--navidad-verde)" stroke-width="3"/>' +
      '</g>';
  }

  function dibujoTrineo() {
    return '<svg viewBox="0 0 250 66">' +
      // riendas
      '<path d="M66 36Q120 46 150 35T212 34" fill="none" style="stroke:var(--navidad-dorado)" stroke-width="1.500"/>' +
      // bolsa, Papá Noel y trineo
      '<circle cx="22" cy="31" r="13" style="fill:var(--navidad-verde)"/>' +
      '<path d="M34 42c0-14 4-20 12-20s12 6 12 20z" style="fill:var(--navidad-rojo)"/>' +
      '<circle cx="47" cy="17" r="7" fill="#f1c6a3"/>' +
      '<path d="M40 19q7 15 14 0-7 4-14 0z" style="fill:var(--navidad-blanco)"/>' +
      '<path d="M39 14q4-15 20-6l-5 6z" style="fill:var(--navidad-rojo)"/>' +
      '<path d="M39 13h16" style="stroke:var(--navidad-blanco)" stroke-width="3.500" stroke-linecap="round"/>' +
      '<circle cx="60" cy="9" r="3.500" style="fill:var(--navidad-blanco)"/>' +
      '<path d="M5 30q4 12 16 11h38q4-10 12-10-2 22-18 22H22Q6 52 5 30z" style="fill:var(--navidad-rojo)"/>' +
      '<path d="M10 45h52" style="stroke:var(--navidad-dorado)" stroke-width="2.500"/>' +
      '<path d="M8 61h55q12 0 11-11M24 53v8M50 53v8" fill="none" style="stroke:var(--navidad-dorado)" stroke-width="3" stroke-linecap="round"/>' +
      reno(110) + reno(180) +
      '</svg>';
  }

  function puedeTrineo() {
    return document.body.classList.contains(CLASE) && !sinMovimiento() && !equipoFlojo();
  }

  function quitarTrineo() {
    if (!trineo) return;
    trineo.remove();
    trineo = null;
  }

  function cruzarTrineo() {
    if (!puedeTrineo() || trineo) return;
    trineo = document.createElement('div');
    trineo.className = 'pm-trineo';
    trineo.setAttribute('aria-hidden', 'true');
    trineo.innerHTML = dibujoTrineo(); // SVG fijo, sin datos externos
    trineo.addEventListener('animationend', quitarTrineo);
    document.body.appendChild(trineo);
  }

  // Al enviar el pedido se abre WhatsApp: se espera un momento y, si la página
  // quedó oculta, hasta que vuelva a verse.
  function programarTrineo() {
    clearTimeout(relojTrineo);
    relojTrineo = setTimeout(function () {
      if (!trineoPendiente || document.hidden) return;
      trineoPendiente = false;
      cruzarTrineo();
    }, 600);
  }

  function lanzarTrineo() {
    try {
      if (!puedeTrineo()) return false;
      trineoPendiente = true;
      programarTrineo();
      return true;
    } catch (e) { return false; }
  }

  // Panel "pedido recibido / programado": una vez por apertura (una por pedido).
  // El ícono "es-aviso" es el respaldo por WhatsApp: ahí no hay trineo.
  function observarPedidoRecibido() {
    var panel = document.getElementById('pedido-recibido');
    var icono = document.getElementById('pedido-recibido-icono');
    if (!panel || !icono) return;
    new MutationObserver(function () {
      if (!panel.hidden && !icono.classList.contains('es-aviso')) lanzarTrineo();
    }).observe(panel, { attributes: true, attributeFilter: ['hidden'] });
  }

  function alCambiarVisibilidad() {
    if (trineo) trineo.classList.toggle('pm-trineo-pausa', document.hidden);
    if (trineoPendiente && !document.hidden) programarTrineo();
  }

  function aplicar(activo) {
    document.body.classList.toggle(CLASE, activo);
    if (activo) {
      crearNieve();
    } else {
      quitarNieve();
      quitarTrineo();
      trineoPendiente = false;
      rafagas.slice().forEach(quitarRafaga);
    }
  }

  window.PMNavidad = { lanzarTrineo: lanzarTrineo };

  // Lectura pública directa por REST (no depende de main.js ni de supabase-js).
  function leerServidor() {
    var corte = window.AbortController ? new AbortController() : null;
    var reloj = corte ? setTimeout(function () { corte.abort(); }, 6000) : null;
    return fetch('data/nube.json', { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('sin-config'); return r.json(); })
      .then(function (cfg) {
        return fetch(cfg.supabaseUrl + '/rest/v1/config_negocio?select=valor&clave=eq.tema_navidad', {
          cache: 'no-store',
          headers: { apikey: cfg.supabaseAnonKey, Authorization: 'Bearer ' + cfg.supabaseAnonKey },
          signal: corte ? corte.signal : undefined
        });
      })
      .then(function (r) { if (!r.ok) throw new Error('sin-respuesta'); return r.json(); })
      .then(function (filas) {
        if (!Array.isArray(filas)) throw new Error('respuesta-invalida');
        var valor = filas[0] && filas[0].valor;
        return !!valor && valor.activo === true;
      })
      .finally(function () { if (reloj) clearTimeout(reloj); });
  }

  function iniciar() {
    try {
      var observador = new MutationObserver(actualizarNieve);
      VENTANAS.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) observador.observe(el, { attributes: true, attributeFilter: ['hidden'] });
      });
      document.addEventListener('visibilitychange', actualizarNieve);
      document.addEventListener('visibilitychange', alCambiarVisibilidad);
      // En captura: "Ver carta" corta la propagación en main.js
      document.addEventListener('click', alTocar, { capture: true, passive: true });
      observarPedidoRecibido();
      if (reducir && reducir.addEventListener) {
        reducir.addEventListener('change', function () {
          quitarNieve();
          if (document.body.classList.contains(CLASE)) crearNieve();
        });
      }

      if (enVistaPrevia()) {
        try { window.sessionStorage.setItem(CLAVE_VISTA, '1'); } catch (e) {}
        aplicar(true);
        return;
      }
      try { window.sessionStorage.removeItem(CLAVE_VISTA); } catch (e) {}

      // Último valor conocido mientras responde el servidor
      aplicar(document.body.classList.contains(CLASE));
      leerServidor().then(function (activo) {
        guardarCache(activo);
        aplicar(activo);
      }).catch(function () {
        // Sin red o sin respuesta: queda como estaba.
      });
    } catch (e) {
      console.warn('Tema navideño: no se pudo iniciar.', e);
    }
  }

  iniciar();
})();
