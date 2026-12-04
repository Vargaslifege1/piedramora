/* Tema navideño (038). El interruptor es config_negocio 'tema_navidad' {activo}.
 * El script inline de index.html pone la clase con el último valor conocido (sin
 * parpadeo); acá se confirma con el servidor y se maneja la nieve.
 * Vista previa: ?tema=navidad (solo en esa pestaña; ?tema=normal la saca). */
(function () {
  'use strict';

  var CLASE = 'tema-navidad';
  var CLAVE_ACTIVO = 'pm_tema_navidad'; // localStorage: '1' si el servidor dijo activo
  var CLAVE_VISTA = 'pm_tema_vista';    // sessionStorage: vista previa
  // Ventanas sobre las que no tiene que haber nieve
  var VENTANAS = ['carta-panel', 'checkout-panel', 'pedido-recibido', 'calificar-panel',
    'confirmacion-panel', 'modal-adicionales', 'modal-mapa-fullscreen'];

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

  // Pocos copos; ninguno con "reducir movimiento" o ahorro de datos.
  function cantidadCopos() {
    if (reducir && reducir.matches) return 0;
    var red = navigator.connection;
    if (red && red.saveData) return 0;
    var nucleos = navigator.hardwareConcurrency || 4;
    var memoria = navigator.deviceMemory || 4;
    if (nucleos <= 2 || memoria <= 2) return 8;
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

  function aplicar(activo) {
    document.body.classList.toggle(CLASE, activo);
    if (activo) crearNieve();
    else quitarNieve();
  }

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
