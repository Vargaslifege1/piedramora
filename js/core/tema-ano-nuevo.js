/* Tema Año Nuevo: lo que se mueve (destellos cayendo, estallido al tocar botones), la tarjeta de
 * bienvenida y la línea de "pedido enviado". Se carga solo cuando el tema está prendido, después de
 * "load" (tema-festivo.js), así no afecta el LCP. El resto es CSS en tema-ano-nuevo.css.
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
  var ESTRELLA = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0l2.600 7.400L20 10l-7.400 2.600L10 20l-2.600-7.400L0 10l7.400-2.600z" fill="currentColor"/></svg>';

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

  function yaVista() {
    try { return window.sessionStorage.getItem(CLAVE_VISTA_TARJETA) === '1'; } catch (e) { return false; }
  }

  function cerrarTarjeta() {
    if (!tarjeta) return;
    var t = tarjeta;
    tarjeta = null;
    t.fondo.classList.remove('visible');
    t.caja.classList.remove('abierta');
    document.removeEventListener('keydown', t.teclas, true);
    if (t.observador) t.observador.disconnect();
    setTimeout(function () {
      t.fondo.remove();
      t.caja.remove();
      if (t.foco && t.foco.focus) { try { t.foco.focus({ preventScroll: true }); } catch (e) {} }
    }, 320);
  }

  function aro(caja) {
    if (sinMovimiento()) return;
    var capa = document.createElement('div');
    capa.className = 'pm-bienvenida-chispas';
    capa.setAttribute('aria-hidden', 'true');
    var total = equipoFlojo() ? 8 : 12;
    for (var i = 0; i < total; i++) {
      var c = document.createElement('i');
      var angulo = (i + Math.random() * 0.4) * 2 * Math.PI / total;
      var radio = 120 + Math.random() * 40;
      var lado = Math.round(9 + Math.random() * 8) + 'px';
      c.style.width = lado;
      c.style.height = lado;
      c.style.animationDelay = (i % 3) * 90 + 'ms';
      c.style.setProperty('--dx', Math.round(Math.cos(angulo) * radio) + 'px');
      c.style.setProperty('--dy', Math.round(Math.sin(angulo) * radio * 0.8) + 'px');
      capa.appendChild(c);
    }
    caja.appendChild(capa);
  }

  function mostrarTarjeta(forzada) {
    if (tarjeta) return;
    var texto = F.textoBienvenida(T.ahora());
    if (forzada === 'antes') texto = { titulo: F.CONFIG.bienvenida.antes.titulo, detalle: F.CONFIG.bienvenida.antes.detalle, festivo: false };
    if (forzada === 'feliz') texto = { titulo: F.CONFIG.bienvenida.desde.titulo, detalle: F.CONFIG.bienvenida.desde.detalle, festivo: true };

    var fondo = document.createElement('div');
    fondo.className = 'pm-bienvenida-fondo';
    var caja = document.createElement('div');
    caja.className = 'pm-bienvenida' + (texto.festivo ? ' pm-bienvenida-festiva' : '');
    caja.setAttribute('role', 'dialog');
    caja.setAttribute('aria-modal', 'true');
    caja.setAttribute('aria-labelledby', 'pm-bienvenida-titulo');
    caja.tabIndex = -1;

    var cerrar = document.createElement('button');
    cerrar.type = 'button';
    cerrar.className = 'pm-bienvenida-x';
    cerrar.setAttribute('aria-label', F.CONFIG.bienvenida.cerrar);
    cerrar.textContent = '\u00D7';
    var estrella = document.createElement('span');
    estrella.className = 'pm-bienvenida-estrella';
    estrella.innerHTML = ESTRELLA; // SVG fijo, sin datos externos
    var titulo = document.createElement('p');
    titulo.className = 'pm-bienvenida-titulo';
    titulo.id = 'pm-bienvenida-titulo';
    titulo.textContent = texto.titulo; // textContent: nunca HTML
    var detalle = document.createElement('p');
    detalle.className = 'pm-bienvenida-detalle';
    detalle.textContent = texto.detalle || '';
    caja.append(cerrar, estrella, titulo, detalle);

    fondo.addEventListener('click', cerrarTarjeta);
    cerrar.addEventListener('click', cerrarTarjeta);
    var teclas = function (e) {
      if (e.key === 'Escape') { e.preventDefault(); cerrarTarjeta(); }
      else if (e.key === 'Tab') { e.preventDefault(); cerrar.focus(); } // el único enfocable es la X
    };
    document.addEventListener('keydown', teclas, true);

    // Si se abre cualquier ventana (por ejemplo un panel automático), la tarjeta se va sola.
    var observador = new MutationObserver(function () { if (hayVentanaAbierta()) cerrarTarjeta(); });
    VENTANAS.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) observador.observe(el, { attributes: true, attributeFilter: ['hidden'] });
    });

    tarjeta = { fondo: fondo, caja: caja, teclas: teclas, observador: observador, foco: document.activeElement };
    document.body.append(fondo, caja);
    if (texto.festivo) aro(caja);
    window.requestAnimationFrame(function () {
      fondo.classList.add('visible');
      caja.classList.add('abierta');
      try { caja.focus({ preventScroll: true }); } catch (e) {}
    });
    if (!forzada) {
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
    // Pedido en curso o una ventana abierta: no se muestra (ni se insiste en esta visita).
    if (hayVentanaAbierta() || (!forzada && carritoConProductos())) return;
    mostrarTarjeta(forzada);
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
