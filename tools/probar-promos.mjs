// Pruebas del estado de las promos (vigente / programada / terminada). Uso: node tools/probar-promos.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';

globalThis.window = globalThis;

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
await import(pathToFileURL(resolve(raiz, 'js/core/utils.js')).href);
const PM = globalThis.PM;

let fallos = 0;
function probar(nombre, obtenido, esperado) {
  const ok = JSON.stringify(obtenido) === JSON.stringify(esperado);
  if (!ok) fallos += 1;
  console.log(`${ok ? 'OK' : 'FALLA'} - ${nombre}${ok ? '' : `: esperado ${JSON.stringify(esperado)}, obtenido ${JSON.stringify(obtenido)}`}`);
}

const estado = (producto, ahora) => PM.estadoPromo(producto, Date.parse(ahora));
const rango = {
  oferta_desde: '2026-12-10T00:00:00-03:00',
  oferta_hasta: '2026-12-20T23:59:00-03:00'
};

probar('vigente dentro del rango', estado(rango, '2026-12-15T12:00:00-03:00'), 'vigente');
probar('programada: un segundo antes de las 00:00', estado(rango, '2026-12-09T23:59:59-03:00'), 'programada');
probar('vigente: justo a las 00:00 del inicio', estado(rango, '2026-12-10T00:00:00-03:00'), 'vigente');
probar('vigente: a las 23:59:00 del día de fin', estado(rango, '2026-12-20T23:59:00-03:00'), 'vigente');
probar('terminada: un segundo después', estado(rango, '2026-12-20T23:59:01-03:00'), 'terminada');
probar('hora argentina: 02:59 UTC del 21 todavía es el 20 a las 23:59', estado(rango, '2026-12-21T02:59:00Z'), 'vigente');
probar('hora argentina: 03:00 UTC del 21 ya terminó', estado(rango, '2026-12-21T03:00:00Z'), 'terminada');
probar('fecha cargada sin offset se lee como argentina',
  estado({ oferta_hasta: '2026-12-20T23:59' }, '2026-12-21T02:59:00Z'), 'vigente');
probar('sin fechas: vigente siempre', estado({}, '2099-01-01T00:00:00-03:00'), 'vigente');
probar('sin fechas, oferta del día: vigente',
  estado({ tipoOferta: 'dia', delivery_oferta: 100 }, '2099-01-01T00:00:00-03:00'), 'vigente');
probar('sin fechas, oferta de la semana: vigente',
  estado({ tipoOferta: 'semana', delivery_oferta: 100 }, '2099-01-01T00:00:00-03:00'), 'vigente');
probar('fechas vacías o ilegibles: vigente',
  estado({ oferta_desde: '', oferta_hasta: 'mañana' }, '2026-12-15T12:00:00-03:00'), 'vigente');
probar('solo desde, ya empezó: vigente',
  estado({ oferta_desde: rango.oferta_desde }, '2027-01-01T00:00:00-03:00'), 'vigente');

if (fallos > 0) {
  console.error(`\n${fallos} caso(s) fallaron.`);
  process.exit(1);
}
console.log('\nTodos los casos pasaron.');
