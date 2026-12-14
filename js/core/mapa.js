/* Carga de Leaflet a pedido (checkout y encargos).
 *   PM.cargarLeaflet()      -> promesa; baja JS y CSS una sola vez (SRI, 10 s). Si falla, se puede reintentar.
 *   PM.conMapa(caja, {...}) -> corre listo() con Leaflet disponible; mientras tanto muestra el estado en la caja.
 *   PM.cancelarMapa(caja)   -> descarta lo pendiente de esa caja. */
(function (window) {
  'use strict';

  var PM = window.PM = window.PM || {};
  var BASE = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet';
  var SRI_JS = 'sha384-cxOPjt7s7Iz04uaHJceBmS+qpjv2JkIHNVcuOrM+YHwZOmJGBXI00mdUXEq65HTH';
  var SRI_CSS = 'sha384-sHL9NAb7lN7rfvG5lfHpm643Xkcjzp4jFvuavGOndn6pjVqS6ny56CAt3nsEVT4H';
  var TIEMPO_LIMITE_MS = 10000;
  var promesa = null;
  var cssListo = false;

  function jsListo() { return !!(window.L && window.L.map); }
  function leafletListo() {
    return jsListo() && (cssListo || !!document.querySelector('link[href="' + BASE + '.css"]:not([data-pm-cargando])'));
  }

  function bajar(nodo, integridad) {
    return new Promise(function (ok, mal) {
      nodo.integrity = integridad;
      nodo.crossOrigin = 'anonymous';
      nodo.setAttribute('data-pm-cargando', '');
      var reloj = setTimeout(fallar, TIEMPO_LIMITE_MS);
      function fallar() { clearTimeout(reloj); nodo.remove(); mal(new Error('mapa-no-disponible')); }
      nodo.onload = function () { clearTimeout(reloj); nodo.removeAttribute('data-pm-cargando'); ok(); };
      nodo.onerror = fallar;
      if (nodo.tagName === 'LINK') {
        // Antes de style.css: si va al final, leaflet.css le gana a nuestros estilos del mapa.
        document.head.insertBefore(nodo, document.querySelector('link[rel="stylesheet"][href^="style.css"]'));
      } else {
        document.head.appendChild(nodo);
      }
    });
  }

  function bajarCss() {
    if (cssListo || document.querySelector('link[href="' + BASE + '.css"]:not([data-pm-cargando])')) return Promise.resolve();
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = BASE + '.css';
    return bajar(link, SRI_CSS).then(function () { cssListo = true; });
  }

  function bajarJs() {
    if (jsListo()) return Promise.resolve();
    var script = document.createElement('script');
    script.src = BASE + '.js';
    return bajar(script, SRI_JS).then(function () { if (!jsListo()) throw new Error('mapa-no-disponible'); });
  }

  PM.cargarLeaflet = function () {
    if (leafletListo()) return Promise.resolve();
    if (!promesa) {
      promesa = Promise.all([bajarCss(), bajarJs()]).then(
        function () { promesa = null; },
        function (error) { promesa = null; throw error; }
      );
    }
    return promesa;
  };

  function quitarEstado(caja) {
    var previo = caja.querySelector(':scope > .pm-mapa-estado');
    if (previo) previo.remove();
  }

  function ponerEstado(caja, texto, etiqueta, alTocar) {
    quitarEstado(caja);
    if (window.getComputedStyle(caja).position === 'static') caja.style.position = 'relative';
    var estado = document.createElement('div');
    estado.className = 'pm-mapa-estado';
    estado.setAttribute('role', 'status');
    estado.addEventListener('click', function (e) { e.stopPropagation(); }); // no abrir lo que haya debajo
    var p = document.createElement('p');
    p.textContent = texto;
    estado.appendChild(p);
    if (alTocar) {
      var boton = document.createElement('button');
      boton.type = 'button';
      boton.textContent = etiqueta;
      boton.addEventListener('click', alTocar);
      estado.appendChild(boton);
    }
    caja.appendChild(estado);
  }

  PM.cancelarMapa = function (caja) {
    if (!caja) return;
    caja._pmIntento = (caja._pmIntento || 0) + 1;
    quitarEstado(caja);
  };

  // opciones: { error: texto, listo: fn, alEsperar?: fn, alFallar?: fn, cerrar?: fn }
  // "cerrar": para cajas a pantalla completa, da una salida mientras carga.
  PM.conMapa = function (caja, opciones) {
    PM.cancelarMapa(caja); // manda el último pedido
    if (leafletListo()) { opciones.listo(); return; } // sin demora, como siempre
    var intento = caja._pmIntento;
    if (opciones.alEsperar) opciones.alEsperar();
    ponerEstado(caja, 'Cargando el mapa…', 'Cerrar', opciones.cerrar && function () {
      PM.cancelarMapa(caja);
      opciones.cerrar();
    });
    PM.cargarLeaflet().then(function () {
      if (caja._pmIntento !== intento) return;
      quitarEstado(caja);
      opciones.listo();
    }, function () {
      if (caja._pmIntento !== intento) return;
      ponerEstado(caja, opciones.error, 'Reintentar', function () { PM.conMapa(caja, opciones); });
      if (opciones.alFallar) opciones.alFallar();
    });
  };
})(window);
