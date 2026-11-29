// Importa un CSV de movimientos del banco a la base de datos
// Uso (desde backend/):  npm run importar -- ../docs/ejemplos/movimientos-ejemplo.csv
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import db from '../src/db.js';
import { normalizarCsv } from '../src/csv/normalizar.js';

const ruta = process.argv[2];
if (!ruta) {
  console.error('Uso: npm run importar -- <archivo.csv>');
  process.exit(1);
}

// npm ejecuta el script desde backend/; INIT_CWD es la carpeta desde la que lo lanzaste
const archivo = resolve(process.env.INIT_CWD ?? process.cwd(), ruta);

// Muchos bancos exportan en Latin-1: si las tildes llegan rotas (�), releemos así
const bytes = readFileSync(archivo);
let texto = bytes.toString('utf8');
if (texto.includes('�')) texto = bytes.toString('latin1');

const filas = normalizarCsv(texto);

const existe = db.prepare(
  'SELECT 1 FROM transacciones WHERE fecha = ? AND tipo = ? AND cantidad = ? AND descripcion = ?'
);
const insertar = db.prepare(
  `INSERT INTO transacciones (tipo, cantidad, categoria, descripcion, fecha)
   VALUES (@tipo, @cantidad, @categoria, @descripcion, @fecha)`
);

// Transacción: o entran todas las filas nuevas o ninguna (no deja importaciones a medias)
const importar = db.transaction((lista) => {
  let nuevas = 0;
  for (const fila of lista) {
    if (existe.get(fila.fecha, fila.tipo, fila.cantidad, fila.descripcion)) continue;
    insertar.run(fila);
    nuevas++;
  }
  return nuevas;
});

const nuevas = importar(filas);
console.log(`Archivo: ${archivo}`);
console.log(`Leídas ${filas.length} filas -> ${nuevas} nuevas, ${filas.length - nuevas} duplicadas (ignoradas)`);
