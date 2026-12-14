// Pruebas del estado de las promos (vigente / programada / terminada). Uso: node tools/probar-promos.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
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

// Saca funciones reales de admin.js / main.js (por nombre) para probarlas sin navegador.
function cargarFunciones(archivo, nombres, contexto) {
  const fuente = readFileSync(resolve(raiz, archivo), 'utf8').replace(/\r\n/g, '\n');
  const codigo = nombres.map((nombre) => {
    const hallado = fuente.match(new RegExp(`^( *)function ${nombre}\\([\\s\\S]*?\\n\\1}$`, 'm'));
    if (!hallado) throw new Error(`No está ${nombre} en ${archivo}`);
    return hallado[0];
  }).join('\n');
  const ctx = vm.createContext({ PM, ...contexto });
  vm.runInContext(codigo, ctx);
  return ctx;
}

/* ===== Admin: al guardar no se pierden las fechas ===== */
function guardar(extra) {
  const producto = {
    id: 'promo_x', categoria: 'promo', nombre: 'X', foto: 'a.webp', sucursales: ['maestro-quiroga'],
    precios: { delivery: 1000, mesa: 1200 }, delivery_oferta: 800, agotado: false, ...extra
  };
  const ctx = cargarFunciones('admin.js', ['tipoOfertaProducto', 'precioOfertaValido', 'normalizarCartaParaGuardar'], {
    carta: { categorias: [], productos: [producto] },
    TIPOS_OFERTA: ['dia', 'semana', 'fecha'],
    SUCURSALES_POR_DEFECTO: ['maestro-quiroga'],
    esRutaImagenSegura: () => true,
    rutaImagenCategoria: () => 'a.webp',
    categoriaPorId: () => null
  });
  ctx.normalizarCartaParaGuardar();
  return [producto.oferta_desde, producto.oferta_hasta];
}

probar('guardar conserva desde y hasta', guardar({ tipoOferta: 'fecha', ...rango }), [rango.oferta_desde, rango.oferta_hasta]);
probar('guardar una oferta ya cargada (solo hasta, con su hora) no la cambia',
  guardar({ tipoOferta: 'fecha', oferta_hasta: '2026-12-20T20:30:00-03:00' }), [undefined, '2026-12-20T20:30:00-03:00']);
probar('guardar "del día" sin fechas no agrega fechas', guardar({ tipoOferta: 'dia' }), [undefined, undefined]);
probar('guardar "de la semana" sin fechas no agrega fechas', guardar({ tipoOferta: 'semana' }), [undefined, undefined]);

if (fallos > 0) {
  console.error(`\n${fallos} caso(s) fallaron.`);
  process.exit(1);
}
console.log('\nTodos los casos pasaron.');
