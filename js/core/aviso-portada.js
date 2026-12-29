/* Aviso temporal: franja de la portada y texto de la bienvenida. No tiene nada de pedidos.
 * Los textos y fechas se cargan en admin > Sitio > "Aviso temporal" (config_negocio 'aviso_portada').
 * La fila la lee tema-festivo.js (junto con los temas) y la entrega acá con recibir().
 * Antes del día anunciado rigen "franja" y "bienvenida_*"; ese día, "*_dia" (la bienvenida conserva
 * el título del tema). Pasado el día o fuera de [desde, hasta) no se muestra nada.
 * Vista previa sin guardar: ?aviso=antes | ?aviso=dia. */
(function () {
  'use strict';

  // Valores con los que el admin arranca el formulario (y la vista previa sin fila guardada).
  var DEFECTO = {
    desde: '2026-12-29T00:00:00-03:00',
    hasta: '2027-01-02T00:00:00-03:00',
    dia: '2027-01-01',
    franja: 'El 1 de enero abrimos, desde las 20:30',
    franja_dia: 'Hoy 1 de enero abrimos, desde las 20:30',
    bienvenida_titulo: '¡Gracias por ser parte de Piedra Mora!',
    bienvenida_detalle: 'El 1 de enero abrimos desde las 20:30.',
    bienvenida_detalle_dia: 'Hoy abrimos desde las 20:30'
  };

  function texto(v) { return typeof v === 'string' ? v.trim() : ''; }
  function fechaAR(ms) { return new Date(ms - 3 * 3600 * 1000).toISOString().slice(0, 10); }

  // Fila cruda + instante (ms) -> { esDia, franja, titulo, detalle } o null si no corresponde.
  // forzar = 'antes' | 'dia' (vista previa): ignora encendido y fechas.
  function resolver(valor, ahora, forzar) {
    var v = valor && typeof valor === 'object' ? valor : null;
    var esDia;
    if (forzar) {
      v = v || DEFECTO;
      esDia = forzar === 'dia';
    } else {
      if (!v || v.activo !== true) return null;
      var desde = Date.parse(v.desde);
      var hasta = Date.parse(v.hasta);
      if (!(ahora >= desde && ahora < hasta)) return null; // fecha rota o ausente: no se muestra
      var dia = texto(v.dia);
      var hoy = fechaAR(ahora);
      if (dia && hoy > dia) return null; // un "Hoy abrimos" viejo no puede quedar colgado
      esDia = dia === hoy;
    }
    return {
      esDia: esDia,
      franja: texto(esDia ? v.franja_dia : v.franja),
      titulo: esDia ? '' : texto(v.bienvenida_titulo),
      detalle: texto(esDia ? v.bienvenida_detalle_dia : v.bienvenida_detalle)
    };
  }

  /* ----- Bienvenida ----- */
  // base = { titulo, detalle, festivo } del tema (festivo.js). Lo que el aviso deje vacío, queda igual.
  function textoBienvenida(base, valor, ahora, forzar) {
    var a = resolver(valor, ahora, forzar);
    if (!a || (!a.titulo && !a.detalle)) return base;
    return {
      titulo: a.titulo || base.titulo,
      // Con título propio no se arrastra la bajada del tema.
      detalle: a.detalle || (a.titulo ? '' : base.detalle),
      festivo: base.festivo
    };
  }

  /* ----- Estado en la página ----- */
  var fila = null;
  var recibido = false;
  var esperando = [];
  var reloj = null;
  var ahoraFn = Date.now;

  function parametros() {
    try { return new URLSearchParams(window.location.search); } catch (e) { return null; }
  }
  function previa() {
    var p = parametros();
    var v = p && p.get('aviso');
    return v === 'antes' || v === 'dia' ? v : null;
  }
  function enModoMesa() {
    var p = parametros();
    return !!p && (p.has('mesa') || p.has('solo-carta') || p.has('calificar') || p.get('modo') === 'mesa');
  }

  /* ----- Franja ----- */
  function pintarFranja() {
    var el = typeof document !== 'undefined' && document.getElementById('aviso-portada');
    if (!el) return;
    var a = enModoMesa() ? null : resolver(fila, ahoraFn(), previa());
    var t = a ? a.franja : '';
    if (el.textContent !== t) el.textContent = t; // textContent: el texto lo escribe una persona
    el.hidden = !t;
  }

  // Con la página abierta: repinta al empezar, al cambiar de día y al vencer.
  function programar() {
    clearTimeout(reloj);
    if (!fila || fila.activo !== true) return;
    var ahora = ahoraFn();
    var dia = texto(fila.dia);
    var inicioDia = dia ? Date.parse(dia + 'T00:00:00-03:00') : NaN;
    var futuros = [Date.parse(fila.desde), inicioDia, inicioDia + 24 * 3600 * 1000, Date.parse(fila.hasta)]
      .filter(function (x) { return x > ahora; });
    if (!futuros.length) return;
    var espera = Math.min(Math.min.apply(null, futuros) - ahora + 500, 2147000000);
    reloj = setTimeout(function () { pintarFranja(); programar(); }, espera);
  }

  // valor = fila de config_negocio o null (no existe o no se pudo leer).
  function recibir(valor, fnAhora) {
    fila = valor || null;
    if (fnAhora) ahoraFn = fnAhora;
    recibido = true;
    pintarFranja();
    programar();
    esperando.splice(0).forEach(function (fn) { fn(); });
  }

  // Para que la bienvenida no salga antes de saber si hay aviso. Sin respuesta en 4 s, sale igual.
  function cuandoListo(fn) {
    if (recibido) { fn(); return; }
    var hecho = false;
    var una = function () { if (!hecho) { hecho = true; fn(); } };
    esperando.push(una);
    setTimeout(una, 4000);
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) { pintarFranja(); programar(); }
    });
  }

  window.PM_AVISO = {
    DEFECTO: DEFECTO,
    resolver: resolver,
    textoBienvenida: textoBienvenida,
    bienvenida: function (base) { return textoBienvenida(base, fila, ahoraFn(), previa()); },
    recibir: recibir,
    cuandoListo: cuandoListo
  };
})();
