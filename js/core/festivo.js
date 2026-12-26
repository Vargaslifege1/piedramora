/* Temas de fiesta (Navidad y Año Nuevo): TEXTOS, FECHAS por defecto y reglas de fecha.
 * Lo usan el sitio (tema-festivo.js) y el admin (pestaña Sitio). Sin dependencias.
 *
 * TODOS LOS TEXTOS DEL TEMA DE AÑO NUEVO ESTÁN ACÁ ARRIBA (CONFIG). Para cambiar uno, se edita acá.
 * (El saludo "¡Feliz 2027!" de la portada va en tema-ano-nuevo.css, variable --saludo-portada.)
 *
 * Fechas: siempre hora de Argentina (UTC-3 fijo, sin horario de verano). Se escriben con el
 * "-03:00" al final, así que se comparan como instantes y NO dependen de la zona del dispositivo.
 * Las fechas de abajo son las de por defecto; el admin (Sitio) las pisa sin tocar código:
 * quedan en config_negocio 'tema_navidad' y 'tema_ano_nuevo'.
 */
(function () {
  'use strict';

  // Cada cuánto sale la bienvenida: 'siempre' = en cada carga o recarga de la portada;
  // 'visita' = una sola vez por visita (sessionStorage). Es el único valor a tocar para cambiarlo.
  var BIENVENIDA_FRECUENCIA = 'siempre';

  var CONFIG = {
    // Navidad se apaga sola en "hasta" (no tiene fecha de inicio).
    navidad: { hasta: '2026-12-26T00:00:00-03:00' },
    // Año Nuevo se enciende en "desde" y se apaga solo en "hasta".
    anoNuevo: { desde: '2026-12-26T00:00:00-03:00', hasta: '2027-01-07T00:00:00-03:00' },

    // Bienvenida (frecuencia: BIENVENIDA_FRECUENCIA, arriba).
    bienvenida: {
      frecuencia: BIENVENIDA_FRECUENCIA,
      cambioA: '2027-01-01T00:00:00-03:00', // desde este momento se usa "desde"
      antes: { titulo: 'Cerramos el año con vos. ¡Gracias!', detalle: 'Que 2027 venga con todo.' },
      desde: { titulo: '¡FELIZ 2027!', detalle: '' },
      cerrar: 'Cerrar'
    },

    // Línea extra en la pantalla de "pedido enviado".
    pedidoEnviado: '¡Feliz 2027!'
  };

  var MODOS = ['auto', 'on', 'off'];

  function aMs(iso) {
    if (typeof iso !== 'string' || !iso) return null;
    var t = Date.parse(iso);
    return isFinite(t) ? t : null;
  }

  // Fila cruda de config_negocio (o null) -> { modo, desde, hasta } con milisegundos.
  // "defecto" = { desde, hasta } en ISO. Compatibilidad: {activo:true} (038) = automático;
  // {activo:false} = apagado; fila inexistente = automático con las fechas por defecto.
  function normalizar(valor, defecto) {
    defecto = defecto || {};
    var t = { modo: 'auto', desde: aMs(defecto.desde), hasta: aMs(defecto.hasta) };
    if (!valor || typeof valor !== 'object') return t;
    if (MODOS.indexOf(valor.modo) !== -1) t.modo = valor.modo;
    else if (valor.activo === false) t.modo = 'off';
    var d = aMs(valor.desde);
    var h = aMs(valor.hasta);
    if (d !== null) t.desde = d;
    if (h !== null) t.hasta = h;
    return t;
  }

  // ¿Está prendido en el instante "ahora" (ms)? Rige [desde, hasta): hasta no incluido.
  function activo(t, ahora) {
    if (t.modo === 'on') return true;
    if (t.modo === 'off') return false;
    if (t.desde !== null && ahora < t.desde) return false;
    if (t.hasta !== null && ahora >= t.hasta) return false;
    return true;
  }

  // Próximo instante en que un automático cambia (para reevaluar sin recargar), o null.
  function proximoCambio(t, ahora) {
    if (t.modo !== 'auto') return null;
    var futuros = [t.desde, t.hasta].filter(function (x) { return x !== null && x > ahora; });
    return futuros.length ? Math.min.apply(null, futuros) : null;
  }

  // filas = { navidad: valor|null, anoNuevo: valor|null }. Año Nuevo gana si coinciden.
  function resolver(filas, ahora) {
    filas = filas || {};
    var n = normalizar(filas.navidad, CONFIG.navidad);
    var a = normalizar(filas.anoNuevo, CONFIG.anoNuevo);
    var cambios = [proximoCambio(n, ahora), proximoCambio(a, ahora)].filter(function (x) { return x !== null; });
    return {
      tema: activo(a, ahora) ? 'ano-nuevo' : (activo(n, ahora) ? 'navidad' : null),
      navidad: n,
      anoNuevo: a,
      proximo: cambios.length ? Math.min.apply(null, cambios) : null
    };
  }

  // Tarjeta de bienvenida: texto según la fecha.
  function textoBienvenida(ahora) {
    var corte = aMs(CONFIG.bienvenida.cambioA);
    var festivo = corte !== null && ahora >= corte;
    var t = festivo ? CONFIG.bienvenida.desde : CONFIG.bienvenida.antes;
    return { titulo: t.titulo, detalle: t.detalle, festivo: festivo };
  }

  // Admin: ms <-> "AAAA-MM-DDTHH:mm" en hora de Argentina (para <input type="datetime-local">).
  var OFFSET_AR_MS = 3 * 3600 * 1000;
  function aCampoAR(ms) {
    if (ms === null || !isFinite(ms)) return '';
    return new Date(ms - OFFSET_AR_MS).toISOString().slice(0, 16);
  }
  function deCampoAR(texto) {
    if (typeof texto !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(texto)) return null;
    return aMs(texto + ':00-03:00');
  }
  function aISOAR(ms) {
    return new Date(ms - OFFSET_AR_MS).toISOString().slice(0, 19) + '-03:00';
  }

  window.PM_FESTIVO = {
    CONFIG: CONFIG,
    normalizar: normalizar,
    activo: activo,
    proximoCambio: proximoCambio,
    resolver: resolver,
    textoBienvenida: textoBienvenida,
    aCampoAR: aCampoAR,
    deCampoAR: deCampoAR,
    aISOAR: aISOAR
  };
})();
