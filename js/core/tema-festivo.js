/* Orquestador de los temas de fiesta del sitio (Navidad / Año Nuevo).
 * Decide cuál corresponde según el modo del admin y la fecha (hora de Argentina, ver festivo.js),
 * pone la clase en <body> (tema-navidad | tema-ano-nuevo) y avisa a los módulos de cada tema:
 *   window.PMTema.alCambiar(function (tema) { ... })   // se llama ya con el tema actual y en cada cambio
 *   window.PMTema.actual()                              // 'navidad' | 'ano-nuevo' | null
 *
 * Antes de dibujar, el <script> de index.html pone la clase con la última configuración guardada
 * (localStorage pm_tema_cfg, sin parpadeo). Acá se confirma con el servidor.
 * Vista previa (solo en esa pestaña): ?tema=navidad | ?tema=ano-nuevo | ?tema=normal.
 *
 * Año Nuevo se carga recién cuando hace falta (CSS ya lo pide el script de index.html; el JS se
 * pide después de "load"), así los visitantes sin el tema no descargan nada de eso. */
(function () {
  'use strict';

  var F = window.PM_FESTIVO;
  if (!F) return;

  var CACHE = 'pm_tema_cfg';       // localStorage: modos y fechas (ms) de los dos temas
  var VISTA = 'pm_tema_vista';     // sessionStorage: vista previa
  var CLASES = { 'navidad': 'tema-navidad', 'ano-nuevo': 'tema-ano-nuevo' };
  var MODULO_ANO_NUEVO = 'js/core/tema-ano-nuevo.js';
  var CSS_ANO_NUEVO = 'tema-ano-nuevo.css';

  var filas = { navidad: undefined, anoNuevo: undefined }; // undefined = todavía sin dato del servidor
  var actual = null;
  var escuchas = [];
  var reloj = null;
  var desfase = 0; // reloj del servidor - reloj del dispositivo (si el servidor lo informa)
  var preview = null;
  var moduloPedido = false;

  function ahora() { return Date.now() + desfase; }

  function leerVista() {
    try {
      var q = new URLSearchParams(window.location.search).get('tema');
      if (q) {
        if (q === 'navidad' || q === 'ano-nuevo') { window.sessionStorage.setItem(VISTA, q); return q; }
        window.sessionStorage.removeItem(VISTA);
        return null;
      }
      var g = window.sessionStorage.getItem(VISTA);
      if (g === '1') return 'navidad'; // valor de la versión anterior
      return g === 'navidad' || g === 'ano-nuevo' ? g : null;
    } catch (e) { return null; }
  }

  // Cache: { n: {m, d, h}, a: {m, d, h} } con milisegundos (el script de index.html lo lee igual).
  function cacheDe(t) { return { m: t.modo, d: t.desde, h: t.hasta }; }
  function leerCache() {
    try {
      var c = JSON.parse(window.localStorage.getItem(CACHE) || 'null');
      if (!c || !c.n || !c.a) return null;
      return {
        navidad: { modo: c.n.m, desde: c.n.d, hasta: c.n.h },
        anoNuevo: { modo: c.a.m, desde: c.a.d, hasta: c.a.h }
      };
    } catch (e) { return null; }
  }
  function guardarCache(r) {
    try {
      window.localStorage.setItem(CACHE, JSON.stringify({ n: cacheDe(r.navidad), a: cacheDe(r.anoNuevo) }));
    } catch (e) {}
  }

  // Resolución con lo que haya: servidor > cache. Sin ninguno de los dos no se prende nada.
  function calcular() {
    var ms = ahora();
    if (filas.navidad !== undefined || filas.anoNuevo !== undefined) {
      var r = F.resolver({ navidad: filas.navidad || null, anoNuevo: filas.anoNuevo || null }, ms);
      return r;
    }
    var c = leerCache();
    if (!c) return { tema: null, proximo: null };
    var n = c.navidad, a = c.anoNuevo;
    var prox = [F.proximoCambio(n, ms), F.proximoCambio(a, ms)].filter(function (x) { return x !== null; });
    return {
      tema: F.activo(a, ms) ? 'ano-nuevo' : (F.activo(n, ms) ? 'navidad' : null),
      proximo: prox.length ? Math.min.apply(null, prox) : null
    };
  }

  function asegurarCss() {
    if (document.querySelector('link[href="' + CSS_ANO_NUEVO + '"]')) return;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = CSS_ANO_NUEVO;
    document.head.appendChild(l);
  }

  // El módulo de Año Nuevo (destellos, tarjeta, toques) recién después de "load".
  function pedirModulo() {
    if (moduloPedido) return;
    moduloPedido = true;
    var cargar = function () {
      var s = document.createElement('script');
      s.src = MODULO_ANO_NUEVO;
      s.async = true;
      document.head.appendChild(s);
    };
    if (document.readyState === 'complete') cargar();
    else window.addEventListener('load', cargar, { once: true });
  }

  function aplicar(tema, forzar) {
    if (!forzar && tema === actual) return;
    actual = tema;
    Object.keys(CLASES).forEach(function (t) {
      document.body.classList.toggle(CLASES[t], t === tema);
    });
    if (tema === 'ano-nuevo') { asegurarCss(); pedirModulo(); }
    escuchas.slice().forEach(function (fn) { try { fn(tema); } catch (e) {} });
  }

  function programar(proximo) {
    clearTimeout(reloj);
    reloj = null;
    if (proximo === null || proximo === undefined || preview) return;
    var espera = Math.max(1000, Math.min(proximo - ahora() + 500, 2147000000));
    reloj = setTimeout(reevaluar, espera);
  }

  function reevaluar() {
    var r = calcular();
    aplicar(preview !== null ? preview : r.tema);
    programar(r.proximo);
  }

  // Lectura pública directa por REST (no depende de main.js ni de supabase-js): una sola consulta.
  function leerServidor() {
    var corte = window.AbortController ? new AbortController() : null;
    var temporizador = corte ? setTimeout(function () { corte.abort(); }, 6000) : null;
    return fetch('data/nube.json', { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('sin-config'); return r.json(); })
      .then(function (cfg) {
        return fetch(cfg.supabaseUrl + '/rest/v1/config_negocio?select=clave,valor&clave=in.(tema_navidad,tema_ano_nuevo,aviso_portada)', {
          cache: 'no-store',
          headers: { apikey: cfg.supabaseAnonKey, Authorization: 'Bearer ' + cfg.supabaseAnonKey },
          signal: corte ? corte.signal : undefined
        });
      })
      .then(function (r) {
        if (!r.ok) throw new Error('sin-respuesta');
        try {
          var d = Date.parse(r.headers.get('date'));
          if (isFinite(d) && Math.abs(d - Date.now()) < 10 * 24 * 3600 * 1000) desfase = d - Date.now();
        } catch (e) {}
        return r.json();
      })
      .then(function (lista) {
        if (!Array.isArray(lista)) throw new Error('respuesta-invalida');
        var out = { navidad: null, anoNuevo: null, aviso: null };
        lista.forEach(function (f) {
          if (f.clave === 'tema_navidad') out.navidad = f.valor;
          if (f.clave === 'tema_ano_nuevo') out.anoNuevo = f.valor;
          if (f.clave === 'aviso_portada') out.aviso = f.valor;
        });
        return out;
      })
      .finally(function () { if (temporizador) clearTimeout(temporizador); });
  }

  // El aviso temporal (aviso-portada.js) viaja en la misma lectura; sin dato se le avisa con null.
  function entregarAviso(valor) {
    try { if (window.PM_AVISO) window.PM_AVISO.recibir(valor, ahora); } catch (e) {
      console.warn('Aviso de portada: no se pudo mostrar.', e);
    }
  }

  window.PMTema = {
    actual: function () { return actual; },
    ahora: ahora,
    alCambiar: function (fn) {
      escuchas.push(fn);
      try { fn(actual); } catch (e) {}
    }
  };

  function iniciar() {
    try {
      preview = leerVista();
      // Primero con lo que ya había (cache o vista previa): los módulos arrancan con el tema correcto.
      var r = calcular();
      aplicar(preview !== null ? preview : r.tema, true);
      programar(r.proximo);
      if (preview === null) {
        document.addEventListener('visibilitychange', function () {
          if (!document.hidden) reevaluar(); // volvió a la pestaña: puede haber pasado una fecha
        });
      }
      // En vista previa de un tema también se lee: el aviso no depende del tema.
      leerServidor().then(function (datos) {
        entregarAviso(datos.aviso);
        if (preview !== null) return;
        filas = datos;
        var res = F.resolver(datos, ahora());
        guardarCache(res);
        aplicar(res.tema);
        programar(res.proximo);
      }).catch(function () {
        // Sin red o sin respuesta: queda lo que había.
        entregarAviso(null);
      });
    } catch (e) {
      console.warn('Temas de fiesta: no se pudo iniciar.', e);
    }
  }

  iniciar();
})();
