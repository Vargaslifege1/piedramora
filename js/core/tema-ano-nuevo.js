/* Tema Año Nuevo: lo que se mueve (destellos cayendo, estallido al tocar botones), la tarjeta de
 * bienvenida y la línea de "pedido enviado". Se carga solo cuando el tema está prendido, después de
 * "load" (tema-festivo.js), así no afecta el LCP. El resto es CSS en tema-ano-nuevo.css.
 * La bienvenida es una animación a pantalla completa, sin caja (letras que suben, papelitos y globos
 * desde el 1/1; palabras y destellos antes).
 * TEXTOS y FECHAS: js/core/festivo.js. Vista previa: ?tema=ano-nuevo (y, sumando
 * &bienvenida=antes o &bienvenida=feliz, fuerza esa tarjeta aunque ya se haya visto).
 *
 * Todo lo que dibuja: sin imágenes, sin recibir clics, sin demorar nada. Con "reducir movimiento",
 * ahorro de datos o pestaña oculta no hay animación. */
(function () {
  'use strict';

  var F = window.PM_FESTIVO;
  var T = window.PMTema;
  if (!F || !T || window.PMAnoNuevo) return;
  window.PMAnoNuevo = true;

  var CLAVE_VISTA_TARJETA = 'pm_bienvenida_vista'; // sessionStorage: ya se mostró en esta visita
  // Ventanas sobre las que no tiene que haber destellos ni tarjeta
  var VENTANAS = ['carta-panel', 'checkout-panel', 'pedido-recibido', 'calificar-panel',
    'confirmacion-panel', 'modal-adicionales', 'modal-mapa-fullscreen', 'encargos-panel'];

  var reducir = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var destellos = null;
  var chispas = [];
  var bienvenidaProgramada = false;
  var tarjeta = null;

  function sinMovimiento() {
    if (reducir && reducir.matches) return true;
    var red = navigator.connection;
    return !!(red && red.saveData);
  }

  function sinMovimientoPreferido() { return !!(reducir && reducir.matches); }

  function equipoFlojo() {
    var nucleos = navigator.hardwareConcurrency || 4;
    var memoria = navigator.deviceMemory || 4;
    return nucleos <= 2 || memoria <= 2;
  }

  function hayVentanaAbierta() {
    return VENTANAS.some(function (id) {
      var el = document.getElementById(id);
      return !!el && !el.hidden;
    });
  }

  /* ----- Destellos cayendo (pocos) ----- */
  function cantidadDestellos() {
    if (sinMovimiento()) return 0;
    if (equipoFlojo()) return 4;
    return window.innerWidth < 768 ? 8 : 14;
  }

  function crearDestellos() {
    if (destellos) return;
    var total = cantidadDestellos();
    if (!total) return;
    destellos = document.createElement('div');
    destellos.className = 'pm-destellos';
    destellos.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < total; i++) {
      var d = document.createElement('i');
      var lado = Math.round(7 + Math.random() * 7) + 'px';
      var duracion = 14 + Math.random() * 10;
      d.style.left = ((i + Math.random() * 0.8) * 100 / total).toFixed(2) + '%';
      d.style.width = lado;
      d.style.height = lado;
      d.style.animationDuration = duracion.toFixed(1) + 's';
      // Retraso negativo: desde el primer momento ya hay destellos repartidos
      d.style.animationDelay = (-Math.random() * duracion).toFixed(1) + 's';
      d.style.setProperty('--deriva', Math.round(Math.random() * 50 - 25) + 'px');
      d.style.setProperty('--op', (0.5 + Math.random() * 0.4).toFixed(2));
      destellos.appendChild(d);
    }
    document.body.appendChild(destellos);
    actualizarDestellos();
  }

  function quitarDestellos() {
    if (!destellos) return;
    destellos.remove();
    destellos = null;
  }

  // Oculta con una ventana abierta; pausa con la pestaña en segundo plano.
  function actualizarDestellos() {
    if (!destellos) return;
    destellos.hidden = hayVentanaAbierta();
    destellos.classList.toggle('pm-destellos-pausa', document.hidden);
  }

  /* ----- Estallido al tocar botones -----
     Sí: Pedí acá, Ver carta, + Agregar, Mi tarjeta (activar) y los botones de contacto de las
     sucursales. No: enviar el pedido por WhatsApp, reabrir WhatsApp, "Ver pedido", Aplicar cupón,
     cerrar, +/− del carrito ni nada del checkout: ahí no se mete nada entre el cliente y su pedido. */
  var BOTONES = '[data-pedi-aca], .btn-hero-cta, [data-accion="ver-carta"], .btn-pedido, ' +
    '.btn-agregar-prod, #fidelidad-btn-ver';
  var NO = '.btn-agregar-agotado, .btn-confirmar-whatsapp, #carta-whatsapp, #pedido-recibido-reabrir, ' +
    '#checkout-panel, #pedido-recibido, [disabled], [aria-disabled="true"]';
  var MAX_ESTALLIDOS = 2;

  function quitarEstallido(capa) {
    var i = chispas.indexOf(capa);
    if (i !== -1) chispas.splice(i, 1);
    capa.remove();
  }

  function crearEstallido(x, y) {
    var total = equipoFlojo() ? 8 : 11; // entre 8 y 12
    if (chispas.length >= MAX_ESTALLIDOS) quitarEstallido(chispas[0]);
    var capa = document.createElement('div');
    capa.className = 'pm-chispas';
    capa.setAttribute('aria-hidden', 'true');
    capa.style.left = x + 'px';
    capa.style.top = y + 'px';
    for (var i = 0; i < total; i++) {
      var c = document.createElement('i');
      var angulo = (i + Math.random() * 0.6) * 2 * Math.PI / total;
      var radio = 32 + Math.random() * 34;
      var lado = Math.round(8 + Math.random() * 7) + 'px';
      c.style.width = lado;
      c.style.height = lado;
      c.style.setProperty('--dx', Math.round(Math.cos(angulo) * radio) + 'px');
      c.style.setProperty('--dy', Math.round(Math.sin(angulo) * radio) + 'px');
      capa.appendChild(c);
    }
    document.body.appendChild(capa);
    chispas.push(capa);
    setTimeout(function () { quitarEstallido(capa); }, 650);
  }

  // Solo dibuja, y recién en el próximo cuadro: no frena el evento ni demora lo que hace el botón
  // (navegación, analítica, agregar al carrito).
  function alTocar(e) {
    try {
      if (!document.body.classList.contains('tema-ano-nuevo') || sinMovimiento()) return;
      var boton = e.target && e.target.closest ? e.target.closest(BOTONES) : null;
      if (!boton || boton.matches(NO) || boton.closest(NO)) return;
      var x = e.clientX;
      var y = e.clientY;
      if (!e.detail) { // con teclado: desde el centro del botón
        var caja = boton.getBoundingClientRect();
        x = caja.left + caja.width / 2;
        y = caja.top + caja.height / 2;
      }
      window.requestAnimationFrame(function () { crearEstallido(x, y); });
    } catch (err) {}
  }

  /* ----- Línea en "pedido enviado" ----- */
  function actualizarLineaPedido(activo) {
    var p = document.getElementById('pedido-recibido-festivo');
    if (!p) return;
    p.textContent = activo ? F.CONFIG.pedidoEnviado : '';
    p.hidden = !activo;
  }

  /* ----- Tarjeta de bienvenida -----
     Una vez por visita, después de cargar, y solo si no hay un pedido en curso: con una ventana
     abierta (checkout incluido) o con productos en el carrito no se muestra. */
  function carritoConProductos() {
    try { return typeof CARRITO !== 'undefined' && Array.isArray(CARRITO) && CARRITO.length > 0; }
    catch (e) { return false; }
  }

  function parametros() {
    try { return new URLSearchParams(window.location.search); } catch (e) { return new URLSearchParams(''); }
  }

  // ?bienvenida=antes|feliz solo vale en vista previa (?tema=ano-nuevo guardado en la pestaña).
  function variantePrevia() {
    try {
      var v = parametros().get('bienvenida');
      var enVista = window.sessionStorage.getItem('pm_tema_vista') === 'ano-nuevo';
      return enVista && (v === 'antes' || v === 'feliz') ? v : null;
    } catch (e) { return null; }
  }

  function enModoMesa() {
    var p = parametros();
    return p.has('mesa') || p.has('solo-carta') || p.has('calificar') || p.get('modo') === 'mesa';
  }

  // Con 'siempre' no se recuerda nada: sale en cada carga. Con 'visita', una vez por pestaña.
  // (Dentro de una misma carga nunca se repite: bienvenidaProgramada.)
  function yaVista() {
    if (F.CONFIG.bienvenida.frecuencia !== 'visita') return false;
    try { return window.sessionStorage.getItem(CLAVE_VISTA_TARJETA) === '1'; } catch (e) { return false; }
  }

  function cerrarTarjeta(rapido) {
    if (!tarjeta) return;
    var t = tarjeta;
    tarjeta = null;
    clearTimeout(t.reloj);
    document.removeEventListener('keydown', t.teclas, true);
    document.removeEventListener('visibilitychange', t.visibilidad);
    if (t.observador) t.observador.disconnect();
    t.raiz.classList.add('saliendo');
    t.raiz.classList.remove('abierta');
    setTimeout(function () {
      t.raiz.remove();
      if (t.foco && t.foco.focus) { try { t.foco.focus({ preventScroll: true }); } catch (e) {} }
    }, rapido ? 0 : 750);
  }

  // Cuántas piezas: menos en equipos flojos o con ahorro de datos
  function cuantas(normal, poco) {
    var red = navigator.connection;
    return equipoFlojo() || (red && red.saveData) ? poco : normal;
  }
  function azar(a, b) { return a + Math.random() * (b - a); }

  // Parte el texto en palabras y letras (textContent: nunca HTML). Las palabras no se cortan al
  // saltar de línea. Devuelve la cantidad de letras.
  function armarLetras(el, texto) {
    var n = 0;
    texto.split(' ').forEach(function (palabra, p) {
      if (p) el.appendChild(document.createTextNode(' '));
      var cont = document.createElement('span');
      cont.className = 'pm-palabra';
      Array.from(palabra).forEach(function (ch) {
        var l = document.createElement('span');
        l.className = 'pm-letra';
        l.textContent = ch;
        l.style.setProperty('--i', String(n++));
        l.style.setProperty('--giro', Math.round((Math.random() < 0.5 ? -1 : 1) * azar(14, 30)) + 'deg');
        cont.appendChild(l);
      });
      el.appendChild(cont);
    });
    return n;
  }

  // Parte el texto en palabras que aparecen una tras otra. Devuelve la cantidad de palabras.
  function armarPalabras(el, texto, desde) {
    var n = desde || 0;
    texto.split(' ').forEach(function (palabra, p) {
      if (p) el.appendChild(document.createTextNode(' '));
      var w = document.createElement('span');
      w.className = 'pm-pal';
      w.textContent = palabra;
      w.style.setProperty('--i', String(n++));
      el.appendChild(w);
    });
    return n;
  }

  var COLORES = ['#e31e24', '#d9a441', '#f5f5f0', '#f6e3b0'];
  function globoSVG(color) {
    // Dibujo fijo (sin datos externos): cuerpo, brillo, nudo y piolín
    return '<svg viewBox="0 0 60 100" aria-hidden="true"><ellipse cx="30" cy="34" rx="25" ry="31" fill="' + color + '"/>' +
      '<ellipse cx="20" cy="22" rx="6" ry="10" fill="#fff" opacity="0.35" transform="rotate(-20 20 22)"/>' +
      '<path d="M30 65l-4 7h8z" fill="' + color + '"/>' +
      '<path d="M30 72c-5 6 5 12 0 18s4 8 0 10" fill="none" stroke="#f5f5f0" stroke-opacity="0.6" stroke-width="1.3"/></svg>';
  }

  // Celebración (desde el 1/1): papelitos cayendo y globos subiendo cuando aterrizan las letras
  function celebrar(raiz, aterrizaMs) {
    var papelitos = cuantas(36, 18);
    for (var i = 0; i < papelitos; i++) {
      var p = document.createElement('i');
      p.className = 'pm-papelito';
      var tira = i % 3 === 0;
      p.style.width = (tira ? azar(3, 5) : azar(7, 11)).toFixed(1) + 'px';
      p.style.height = (tira ? azar(18, 28) : azar(10, 16)).toFixed(1) + 'px';
      p.style.left = azar(0, 100).toFixed(1) + '%';
      p.style.background = COLORES[i % COLORES.length];
      p.style.animationDuration = Math.round(azar(2400, 3200)) + 'ms';
      p.style.animationDelay = Math.round(aterrizaMs - 200 + azar(0, 1100)) + 'ms';
      p.style.setProperty('--deriva', Math.round(azar(-70, 70)) + 'px');
      p.style.setProperty('--vuelta', Math.round(azar(540, 1080)) + 'deg');
      raiz.appendChild(p);
    }
    var globos = cuantas(7, 4);
    for (var g = 0; g < globos; g++) {
      var b = document.createElement('div');
      b.className = 'pm-globo';
      b.innerHTML = globoSVG(COLORES[g % 3]); // SVG fijo y colores de una lista propia
      b.style.left = (6 + (g + azar(0.1, 0.8)) * (88 / globos)).toFixed(1) + '%';
      b.style.setProperty('--ancho', Math.round(azar(46, 66)) + 'px');
      b.style.setProperty('--vai', (-azar(0, 2)).toFixed(2) + 's');
      b.style.animationDuration = Math.round(azar(4200, 4900)) + 'ms';
      b.style.animationDelay = Math.round(aterrizaMs - 300 + azar(0, 900)) + 'ms';
      raiz.appendChild(b);
    }
  }

  // Versión elegante (antes del 1/1): destellos dorados subiendo lento
  function burbujas(raiz, empiezaMs) {
    var total = cuantas(18, 10);
    for (var i = 0; i < total; i++) {
      var d = document.createElement('i');
      d.className = 'pm-burbuja';
      var lado = Math.round(azar(7, 15)) + 'px';
      d.style.width = lado;
      d.style.height = lado;
      d.style.left = azar(3, 97).toFixed(1) + '%';
      d.style.animationDuration = Math.round(azar(4600, 5800)) + 'ms';
      d.style.animationDelay = Math.round(empiezaMs + azar(0, 1800)) + 'ms';
      d.style.setProperty('--deriva', Math.round(azar(-26, 26)) + 'px');
      d.style.setProperty('--op', azar(0.55, 0.95).toFixed(2));
      raiz.appendChild(d);
    }
  }

  var DURACION_MS = 6000; // la bienvenida se va sola a los ~6 s

  function mostrarTarjeta(forzada) {
    if (tarjeta) return;
    var texto = F.textoBienvenida(T.ahora());
    if (forzada === 'antes') texto = { titulo: F.CONFIG.bienvenida.antes.titulo, detalle: F.CONFIG.bienvenida.antes.detalle, festivo: false };
    if (forzada === 'feliz') texto = { titulo: F.CONFIG.bienvenida.desde.titulo, detalle: F.CONFIG.bienvenida.desde.detalle, festivo: true };
    if (window.PM_AVISO) texto = window.PM_AVISO.bienvenida(texto); // aviso temporal (aviso-portada.js)
    var quieta = sinMovimientoPreferido();

    var raiz = document.createElement('div');
    raiz.className = 'pm-bienvenida' + (texto.festivo ? ' pm-bienvenida-festiva' : '');
    raiz.setAttribute('role', 'dialog');
    raiz.setAttribute('aria-modal', 'true');
    raiz.setAttribute('aria-labelledby', 'pm-bienvenida-titulo');
    raiz.tabIndex = -1;

    var fondo = document.createElement('div');
    fondo.className = 'pm-bienvenida-fondo';
    var halo = document.createElement('div');
    halo.className = 'pm-bienvenida-halo';
    var cerrar = document.createElement('button');
    cerrar.type = 'button';
    cerrar.className = 'pm-bienvenida-x';
    cerrar.setAttribute('aria-label', F.CONFIG.bienvenida.cerrar);
    cerrar.textContent = '\u00D7';
    var caja = document.createElement('div');
    caja.className = 'pm-bienvenida-texto';
    var titulo = document.createElement('p');
    titulo.className = 'pm-bienvenida-titulo';
    titulo.id = 'pm-bienvenida-titulo';
    titulo.setAttribute('role', 'heading');
    titulo.setAttribute('aria-level', '2');
    titulo.setAttribute('aria-label', texto.titulo);
    var detalle = document.createElement('p');
    detalle.className = 'pm-bienvenida-detalle';
    caja.append(titulo, detalle);
    raiz.append(fondo, halo, caja, cerrar);

    var aterrizaMs = 0;
    if (texto.festivo) {
      var letras = armarLetras(titulo, texto.titulo);
      aterrizaMs = (letras - 1) * 60 + 1000;
      if (texto.detalle) detalle.textContent = texto.detalle;
      raiz.style.setProperty('--t-aterriza', aterrizaMs + 'ms');
      if (!quieta) celebrar(raiz, aterrizaMs);
    } else {
      var palabras = armarPalabras(titulo, texto.titulo, 0);
      armarPalabras(detalle, texto.detalle || '', palabras + 1);
      if (!quieta) burbujas(raiz, 400);
    }

    // Un toque en cualquier lado cierra (la X también); Escape también
    raiz.addEventListener('click', function () { cerrarTarjeta(); });
    var teclas = function (e) {
      if (e.key === 'Escape') { e.preventDefault(); cerrarTarjeta(); }
      else if (e.key === 'Tab') { e.preventDefault(); cerrar.focus(); } // el único enfocable es la X
    };
    document.addEventListener('keydown', teclas, true);

    // Si se abre cualquier ventana (por ejemplo un panel automático), la bienvenida se va sola.
    var observador = new MutationObserver(function () { if (hayVentanaAbierta()) cerrarTarjeta(); });
    VENTANAS.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) observador.observe(el, { attributes: true, attributeFilter: ['hidden'] });
    });

    // Reloj de cierre automático: se frena si la pestaña queda oculta (y las animaciones, en pausa)
    var duracion = quieta ? 5000 : DURACION_MS;
    var restante = duracion;
    var inicioReloj = 0;
    var t = { raiz: raiz, teclas: teclas, observador: observador, foco: document.activeElement, reloj: 0 };
    var correr = function () { inicioReloj = Date.now(); t.reloj = setTimeout(function () { cerrarTarjeta(); }, restante); };
    t.visibilidad = function () {
      if (document.hidden) {
        clearTimeout(t.reloj);
        restante = Math.max(0, restante - (Date.now() - inicioReloj));
        raiz.classList.add('pm-bienvenida-pausa');
      } else {
        raiz.classList.remove('pm-bienvenida-pausa');
        correr();
      }
    };
    document.addEventListener('visibilitychange', t.visibilidad);
    tarjeta = t;
    document.body.append(raiz);
    window.requestAnimationFrame(function () {
      raiz.classList.add('abierta');
      try { raiz.focus({ preventScroll: true }); } catch (e) {}
      correr();
    });
    if (!forzada && F.CONFIG.bienvenida.frecuencia === 'visita') {
      try { window.sessionStorage.setItem(CLAVE_VISTA_TARJETA, '1'); } catch (e) {}
    }
  }

  function intentarBienvenida() {
    var forzada = variantePrevia();
    if (document.hidden) { // pestaña en segundo plano: espera a que la vean
      document.addEventListener('visibilitychange', function volver() {
        if (document.hidden) return;
        document.removeEventListener('visibilitychange', volver);
        intentarBienvenida();
      });
      return;
    }
    if (T.actual() !== 'ano-nuevo') return;
    if (!forzada && (yaVista() || enModoMesa())) return;
    var mostrar = function () {
      // Pedido en curso o una ventana abierta: no se muestra (ni se insiste en esta visita).
      if (T.actual() !== 'ano-nuevo' || hayVentanaAbierta() || (!forzada && carritoConProductos())) return;
      mostrarTarjeta(forzada);
    };
    if (window.PM_AVISO) window.PM_AVISO.cuandoListo(mostrar);
    else mostrar();
  }

  function programarBienvenida() {
    if (bienvenidaProgramada) return;
    bienvenidaProgramada = true;
    // Este módulo ya se pidió después de "load"; un respiro más para no competir con nada.
    setTimeout(intentarBienvenida, 1400);
  }

  /* ----- Encendido / apagado ----- */
  function aplicar(activo) {
    actualizarLineaPedido(activo);
    if (activo) {
      crearDestellos();
      programarBienvenida();
    } else {
      quitarDestellos();
      chispas.slice().forEach(quitarEstallido);
      cerrarTarjeta();
    }
  }

  try {
    var observador = new MutationObserver(actualizarDestellos);
    VENTANAS.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) observador.observe(el, { attributes: true, attributeFilter: ['hidden'] });
    });
    document.addEventListener('visibilitychange', actualizarDestellos);
    // En captura: "Ver carta" corta la propagación en main.js
    document.addEventListener('click', alTocar, { capture: true, passive: true });
    if (reducir && reducir.addEventListener) {
      reducir.addEventListener('change', function () {
        quitarDestellos();
        if (T.actual() === 'ano-nuevo') crearDestellos();
      });
    }
    T.alCambiar(function (tema) { aplicar(tema === 'ano-nuevo'); });
  } catch (e) {
    console.warn('Tema Año Nuevo: no se pudo iniciar.', e);
  }
})();
