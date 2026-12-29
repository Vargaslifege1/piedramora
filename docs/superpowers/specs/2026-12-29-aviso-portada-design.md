# Aviso temporal (portada + bienvenida) — diseño aprobado 2026-12-29

**Para qué:** avisar que el 1/1 se abre, y reutilizarlo en el futuro sin tocar código.

**Enfoques:** (A) fila `config_negocio.aviso_portada` + tarjeta en admin > Sitio; (B) sumar textos
a la fila del tema Año Nuevo (queda atado al tema); (C) textos en `festivo.js` (pide código cada
vez). **Elegido: A.** Sin SQL (lectura pública y escritura del dueño ya existen).

**Valor de la fila:** `{ activo, desde, hasta, dia, franja, franja_dia, bienvenida_titulo,
bienvenida_detalle, bienvenida_detalle_dia }`. Fechas en hora de Argentina; rige `[desde, hasta)`.

**Reglas**
- Sin fila, apagada o fuera de fecha: no se ve nada y la bienvenida usa el texto del tema.
- Antes de `dia`: franja `franja`; bienvenida con `bienvenida_titulo` y `bienvenida_detalle`.
- En `dia`: franja `franja_dia`; la bienvenida conserva el título del tema y suma
  `bienvenida_detalle_dia`.
- Pasado `dia` no se muestra nada aunque `hasta` sea posterior (no quedan textos "Hoy…" viejos).
- La bienvenida sigue dependiendo del tema Año Nuevo; la franja no. En modo mesa no hay franja.
- Vista previa sin guardar: `?aviso=antes` o `?aviso=dia`.

**Código:** todo en `js/core/aviso-portada.js` (franja y bienvenida en funciones propias), sin
relación con pedidos. `tema-festivo.js` suma la clave a su única lectura.
